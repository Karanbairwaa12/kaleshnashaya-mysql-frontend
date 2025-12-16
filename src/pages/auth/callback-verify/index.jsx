// src/pages/auth/CallBackVerify.jsx
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { fetchCurrentUser } from "../../../features/auth/authThunk";
import { setCredentials } from "../../../features/auth/authSlice";

const CallBackVerify = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState(null);

  useEffect(() => {
    const handleOAuthCallback = async () => {
      try {
        const token = searchParams.get("token");
        
        if (!token) {
          throw new Error("No authentication token received");
        }

        // Store token first
        localStorage.setItem("token", token);

        // Verify token and get user data
        const userData = await dispatch(fetchCurrentUser()).unwrap();

        // Update Redux state
        dispatch(setCredentials({ user: userData, token }));

        // Redirect to dashboard
        navigate("/dashboard", { replace: true });

      } catch (err) {
        console.error("OAuth callback error:", err);
        setError(err.message || "Authentication failed");
        
        // Clean up invalid token
        localStorage.removeItem("token");
        
        // Redirect to login after showing error
        setTimeout(() => {
          navigate("/login", { replace: true });
        }, 2000);
      }
    };

    handleOAuthCallback();
  }, [searchParams, dispatch, navigate]);

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center p-8 bg-white rounded-lg shadow-md max-w-md">
          <div className="text-red-500 text-5xl mb-4">✕</div>
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Authentication Failed
          </h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <p className="text-sm text-gray-500">Redirecting to login...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="text-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
        <h2 className="text-xl font-semibold text-gray-800 mb-2">
          Completing Sign In
        </h2>
        <p className="text-gray-600">Please wait...</p>
      </div>
    </div>
  );
};

export default CallBackVerify;