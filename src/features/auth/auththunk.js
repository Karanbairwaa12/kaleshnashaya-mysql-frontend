// src/features/auth/authThunk.js
import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  LOGIN,
  LOGOUT,
  GET_CURRENT_USER,
} from "../../utils/apiPaths";
import { get, post } from "../../api";

// Helper to validate JWT token structure (optional)
const isValidTokenFormat = (token) => {
  if (!token || typeof token !== 'string') return false;
  const parts = token.split('.');
  return parts.length === 3;
};

// Login user
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (data, { rejectWithValue }) => {
    try {
      const response = await post(LOGIN, data);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Login failed"
      );
    }
  }
);

// Logout user
export const logoutUser = createAsyncThunk(
  "auth/logoutUser",
  async (_, { rejectWithValue }) => {
    try {
      await post(LOGOUT);
      localStorage.removeItem("token");
      return true;
    } catch (error) {
      // Even if API fails, clear local token
      localStorage.removeItem("token");
      return rejectWithValue(
        error.response?.data?.message || "Logout failed"
      );
    }
  }
);

// Fetch current user - validates token
export const fetchCurrentUser = createAsyncThunk(
  "auth/fetchCurrentUser",
  async (_, { rejectWithValue }) => {
    try {
      const token = localStorage.getItem("token");
      
      // Quick validation before API call
      if (!token || !isValidTokenFormat(token)) {
        throw new Error("Invalid token format");
      }

      const response = await get(GET_CURRENT_USER);
      return response.data;
    } catch (error) {
      // Clear invalid token
      localStorage.removeItem("token");
      
      return rejectWithValue(
        error.response?.data?.message || "Failed to authenticate user"
      );
    }
  }
);

// // Optional: Refresh token thunk
// export const refreshToken = createAsyncThunk(
//   "auth/refreshToken",
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await get("/refresh-token");
      
//       if (response.data?.token) {
//         localStorage.setItem("token", response.data.token);
//         return response.data;
//       }
      
//       throw new Error("No token received");
//     } catch (error) {
//       localStorage.removeItem("token");
//       return rejectWithValue(
//         error.response?.data?.message || "Token refresh failed"
//       );
//     }
//   }
// );