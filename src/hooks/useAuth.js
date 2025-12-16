// src/hooks/useAuth.js
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginUser, logoutUser, fetchCurrentUser } from "../features/auth/authThunk";
import { clearCredentials } from "../features/auth/authSlice";

export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((state) => state.auth);

  const login = async (credentials) => {
    try {
      const result = await dispatch(loginUser(credentials)).unwrap();
      navigate("/dashboard");
      return result;
    } catch (error) {
      throw error;
    }
  };

  const logout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      navigate("/login");
    } catch (error) {
      // Still navigate to login even if API fails
      dispatch(clearCredentials());
      navigate("/login");
    }
  };

  const checkAuth = async () => {
    try {
      return await dispatch(fetchCurrentUser()).unwrap();
    } catch (error) {
      dispatch(clearCredentials());
      throw error;
    }
  };

  return {
    user: auth.user,
    token: auth.token,
    isAuthenticated: auth.isAuthenticated,
    loading: auth.loading,
    error: auth.error,
    login,
    logout,
    checkAuth,
  };
};

// Usage in components:
// const { isAuthenticated, user, login, logout } = useAuth();