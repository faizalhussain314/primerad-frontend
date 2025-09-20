import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { authApi, LoginRequest, User, ApiError, SignupRequest } from '@/lib/api/auth/auth.api';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;

  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
  checkAuth: () => Promise<void>;
  setLoading: (loading: boolean) => void;
  signup: (userData: SignupRequest) => Promise<void>;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      login: async (credentials: LoginRequest) => {
        set({ isLoading: true, error: null });
        
        try {
          const userData = await authApi.login(credentials);
          
          set({
            user: userData,
            isAuthenticated: true,
            isLoading: false,
            error: null,
          });
        } catch (error) {
          const apiError = error as ApiError;
          set({
            isLoading: false,
            error: apiError.message,
            isAuthenticated: false,
            user: null,
          });
          throw error;
        }
      },

      logout: async () => {
        set({ isLoading: true });
        
        try {
          await authApi.logout();
        } catch (error) {
          console.error('Logout error:', error);
        } finally {
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
            error: null,
          });
          
          if (typeof window !== 'undefined') {
            window.location.href = '/auth/login';
          }
        }
      },

      clearError: () => {
        set({ error: null });
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      checkAuth: async () => {
        // Only check if we don't already have user data
        if (get().user) {
          set({ isAuthenticated: true });
          return;
        }

        set({ isLoading: true });
        
        try {
          const isValid = await authApi.validateToken();
          
          if (isValid) {
            const userData = await authApi.getProfile();
            set({
              user: userData,
              isAuthenticated: true,
              isLoading: false,
            });
          } else {
            set({
              user: null,
              isAuthenticated: false,
              isLoading: false,
            });
          }
        } catch (error) {
          console.error('Auth check failed:', error);
          set({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });
        }
      },
      signup: async (userData: SignupRequest) => {
        set({ isLoading: true, error: null });
        
        try {
          await authApi.signup(userData);
          
          set({
            isLoading: false,
            error: null,
          });
          
          // Don't automatically log in after signup
          // User should verify email or manually login
        } catch (error) {
          const apiError = error as ApiError;
          set({
            isLoading: false,
            error: apiError.message,
          });
          throw error;
        }
      },
    }),
    {
      name: 'auth-storage',
      partialize: (state) => ({
        user: state.user,
      }),
    }
  )
);
