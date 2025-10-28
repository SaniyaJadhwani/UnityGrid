import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { 
  loginStart, 
  loginSuccess, 
  loginFailure, 
  signupSuccess,
  logout, 
  loadUserFromStorage
} from '@/store/slices/authSlice';

export const useAuthRedux = () => {
  const dispatch = useAppDispatch();
  const { user, isAuthenticated, loading, error } = useAppSelector(state => state.auth);

  // Load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('unity-grid-user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        dispatch(loadUserFromStorage(parsedUser));
      } catch (error) {
        console.error('Error parsing saved user data:', error);
        localStorage.removeItem('unity-grid-user');
      }
    }
  }, [dispatch]);

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch(loginStart());
    try {
      const response = await fetch("http://localhost:5001/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        // Store token
        localStorage.setItem('unity-grid-token', data.token);
        dispatch(loginSuccess(data.user));
        return true;
      } else {
        dispatch(loginFailure(data.error || 'Login failed'));
        return false;
      }
    } catch (error) {
      dispatch(loginFailure('Network error. Please try again.'));
      return false;
    }
  };

  const signup = async (userData: { name: string; email: string; phone?: string; password: string }): Promise<boolean> => {
    dispatch(loginStart());
    try {
      const response = await fetch("http://localhost:5001/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userData),
      });

      const data = await response.json();

      if (response.ok) {
        // Store token
        localStorage.setItem('unity-grid-token', data.token);
        dispatch(signupSuccess(data.user));
        return true;
      } else {
        dispatch(loginFailure(data.error || 'Signup failed'));
        return false;
      }
    } catch (error) {
      dispatch(loginFailure('Network error. Please try again.'));
      return false;
    }
  };

  const getProfile = async (): Promise<boolean> => {
    try {
      const response = await fetch("http://localhost:5001/api/auth/profile", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem('unity-grid-token')}`
        },
      });

      const data = await response.json();

      if (response.ok) {
        dispatch(loginSuccess(data.user));
        return true;
      } else {
        dispatch(logout());
        return false;
      }
    } catch (error) {
      dispatch(logout());
      return false;
    }
  };

  const logoutUser = () => {
    localStorage.removeItem('unity-grid-token');
    dispatch(logout());
  };

  return {
    user,
    isAuthenticated,
    loading,
    error,
    login,
    signup,
    logout: logoutUser,
    getProfile,
  };
};