// src/providers/AuthProvider.jsx
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCurrentUser } from "../features/auth/authThunk";
import { clearCredentials } from "../features/auth/authSlice";
import { getValidToken } from "../utils/tokenValidation";

const AuthProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.auth);
  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // Get token and validate format + expiry
        const token = getValidToken();
        
        if (!token) {
          // No valid token found
          setIsInitializing(false);
          return;
        }

        // Token exists and looks valid - verify with backend
        if (!isAuthenticated) {
          await dispatch(fetchCurrentUser()).unwrap();
        }
      } catch (error) {
        // Token verification failed - clear everything
        console.error("Auth initialization failed:", error);
        dispatch(clearCredentials());
      } finally {
        setIsInitializing(false);
      }
    };

    initializeAuth();
  }, [dispatch, isAuthenticated]);

  // Show loading screen only during initial auth check
  if (isInitializing) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return children;
};

export default AuthProvider;