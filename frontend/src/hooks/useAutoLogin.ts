import { useCallback } from 'react';

export const useAutoLogin = () => {
  const autoLogin = useCallback(async () => {
    try {
      // Check if user is already logged in
      const token = localStorage.getItem('authToken');
      if (token) {
        // Validate token with backend
        // For now, just return success
        return Promise.resolve();
      }
      return Promise.resolve();
    } catch (error) {
      console.error('Auto login failed:', error);
      return Promise.resolve();
    }
  }, []);

  return autoLogin;
}; 