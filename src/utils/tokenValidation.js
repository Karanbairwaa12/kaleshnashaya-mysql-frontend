// src/utils/tokenValidation.js

/**
 * Decode JWT token payload without verification
 * This is CLIENT-SIDE ONLY - never trust this for security decisions
 * Backend must always verify tokens properly
 */
export const decodeToken = (token) => {
  try {
    if (!token) return null;
    
    const parts = token.split('.');
    if (parts.length !== 3) return null;
    
    const payload = JSON.parse(atob(parts[1]));
    return payload;
  } catch (error) {
    console.error("Token decode error:", error);
    return null;
  }
};

/**
 * Check if token is expired
 * @param {string} token - JWT token
 * @param {number} bufferSeconds - Buffer time before expiry (default 60s)
 * @returns {boolean}
 */
export const isTokenExpired = (token, bufferSeconds = 60) => {
  const payload = decodeToken(token);
  
  if (!payload || !payload.exp) {
    return true; // No expiry = treat as expired
  }
  
  const currentTime = Math.floor(Date.now() / 1000);
  const expiryTime = payload.exp - bufferSeconds;
  
  return currentTime >= expiryTime;
};

/**
 * Validate token format and expiry
 * NOTE: This is NOT cryptographic verification!
 * Backend must always verify token signature
 */
export const isTokenValid = (token) => {
  if (!token || typeof token !== 'string') {
    return false;
  }
  
  // Check format
  const parts = token.split('.');
  if (parts.length !== 3) {
    return false;
  }
  
  // Check expiry
  if (isTokenExpired(token)) {
    return false;
  }
  
  return true;
};

/**
 * Get token from storage with validation
 */
export const getValidToken = () => {
  const token = localStorage.getItem("token");
  
  if (!token) {
    return null;
  }
  
  if (!isTokenValid(token)) {
    localStorage.removeItem("token");
    return null;
  }
  
  return token;
};

/**
 * Check if token needs refresh
 * @param {string} token 
 * @param {number} thresholdMinutes - Refresh if expires within this many minutes
 * @returns {boolean}
 */
export const shouldRefreshToken = (token, thresholdMinutes = 5) => {
  const payload = decodeToken(token);
  
  if (!payload || !payload.exp) {
    return false;
  }
  
  const currentTime = Math.floor(Date.now() / 1000);
  const thresholdTime = payload.exp - (thresholdMinutes * 60);
  
  return currentTime >= thresholdTime;
};