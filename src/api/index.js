// src/api/axiosInstance.js
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: `${import.meta.env.VITE_API_URL}/api` || "http://localhost:3001/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor - attach token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle token refresh
axiosInstance.interceptors.response.use(
  (res) => res,
  async (err) => {
    const originalRequest = err.config;

    // Don't retry auth endpoints
    const authEndpoints = ["/sign-in", "/sign-up", "/google", "/auth/callback"];
    if (authEndpoints.some(endpoint => originalRequest.url?.includes(endpoint))) {
      return Promise.reject(err);
    }

    // Handle 401 - token expired
    if (err.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Try to refresh the token
        const response = await axiosInstance.get("/refresh-token", { 
          withCredentials: true 
        });
        
        // If refresh returns new token, store it
        if (response.data?.token) {
          localStorage.setItem("token", response.data.token);
        }

        // Retry original request
        return axiosInstance(originalRequest);
      } catch (refreshError) {
        // Refresh failed - clear auth and redirect
        localStorage.removeItem("token");
        
        // Only redirect if not already on login page
        if (!window.location.pathname.includes("/login")) {
          window.location.href = "/login";
        }
        
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(err);
  }
);

// API helper functions
const apiCaller = async (endpoint, method, data = null, params = null) => {
  const config = {
    url: endpoint,
    method,
    data,
    params,
  };

  try {
    const response = await axiosInstance(config);
    return response;
  } catch (error) {
    throw error;
  }
};

export const get = async (endpoint, params) =>
  apiCaller(endpoint, "GET", null, params);
export const post = async (endpoint, data) => 
  apiCaller(endpoint, "POST", data);
export const put = async (endpoint, data) => 
  apiCaller(endpoint, "PUT", data);
export const del = async (endpoint) => 
  apiCaller(endpoint, "DELETE");

export default axiosInstance;