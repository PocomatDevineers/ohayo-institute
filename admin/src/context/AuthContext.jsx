
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';

import { useNavigate } from 'react-router-dom';
import { authApi } from '../api/apiClient';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const initializedRef = useRef(false);

  // --------------------------------------------------
  // Initialize authentication on application startup
  // --------------------------------------------------

  useEffect(() => {
    if (initializedRef.current) {
      return;
    }

    initializedRef.current = true;

    const initializeAuth = async () => {
      try {
        const response = await authApi.getMe();

        const admin =
          response.data?.data?.admin ??
          response.data?.data?.user ??
          response.data?.admin ??
          response.data?.user ??
          null;

        setUser(admin);
      } catch (error) {
        // No valid session or authentication failed.
        setUser(null);

        if (error.response?.status !== 401) {
          console.error(
            '[Auth] Session initialization failed:',
            error.response?.data || error.message
          );
        }
      } finally {
        setIsLoading(false);
      }
    };

    initializeAuth();
  }, []);

  // --------------------------------------------------
  // Login
  // --------------------------------------------------

  const login = useCallback(async (email, password) => {
    try {
      const response = await authApi.login(email, password);

      const admin =
        response.data?.data?.admin ??
        response.data?.data?.user ??
        response.data?.admin ??
        response.data?.user ??
        null;

      if (!admin) {
        return {
          success: false,
          message: 'Login succeeded, but user data was not returned.',
        };
      }

      setUser(admin);

      return {
        success: true,
        user: admin,
      };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.message ||
        'Login failed';

      console.error('[Auth] Login failed:', message);

      return {
        success: false,
        message,
      };
    }
  }, []);

  // --------------------------------------------------
  // Logout
  // --------------------------------------------------

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } catch (error) {
      console.error(
        '[Auth] Logout request failed:',
        error.response?.data || error.message
      );
    } finally {
      setUser(null);

      navigate('/login', {
        replace: true,
      });
    }
  }, [navigate]);

  // --------------------------------------------------
  // Proactively refresh access token before it expires (every 12 mins)
  // --------------------------------------------------

  useEffect(() => {
    if (!user) {
      return;
    }

    const REFRESH_INTERVAL_MS = 12 * 60 * 1000; // 12 minutes (token expires at 15m)

    const intervalId = setInterval(async () => {
      try {
        await authApi.refreshToken();
      } catch (err) {
        // If refresh fails, interceptor or unauthorized listener will handle it
      }
    }, REFRESH_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, [user]);

  // --------------------------------------------------
  // Handle authentication failure from Axios
  // --------------------------------------------------

  useEffect(() => {
    const handleUnauthorized = () => {
      setUser(null);

      navigate('/login', {
        replace: true,
      });
    };

    window.addEventListener(
      'auth:unauthorized',
      handleUnauthorized
    );

    return () => {
      window.removeEventListener(
        'auth:unauthorized',
        handleUnauthorized
      );
    };
  }, [navigate]);

  // --------------------------------------------------
  // Context value
  // --------------------------------------------------

  const value = {
    user,

    isAuthenticated: Boolean(user),
    isLoading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
