import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError } from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export interface ApiError {
  message: string;
  status: number;
}

class ApiClient {
  private instance: AxiosInstance;
  private static _instance: ApiClient;

  private constructor() {
    this.instance = axios.create({
      baseURL: API_BASE_URL,
      timeout: 10000,
      withCredentials: true, // Include cookies in requests
      headers: {
        'Content-Type': 'application/json',
      },
    });

    this.setupInterceptors();
  }

  public static getInstance(): ApiClient {
    if (!ApiClient._instance) {
      ApiClient._instance = new ApiClient();
    }
    return ApiClient._instance;
  }

  private setupInterceptors(): void {
    // Request interceptor - ADD AUTHORIZATION TOKEN HERE
    this.instance.interceptors.request.use(
      (config: any) => {
        // Ensure headers object exists
        if (!config.headers) {
          config.headers = {};
        }

        // Get token from cookies or localStorage
        const token = this.getAuthToken();
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
          console.log('🔑 Authorization header added:', `Bearer ${token.substring(0, 20)}...`);
        } else {
          console.log('⚠️ No auth token found');
        }

        // Add timestamp to prevent caching
        if (config.params) {
          config.params._t = Date.now();
        } else {
          config.params = { _t: Date.now() };
        }

        console.log('🚀 API Request:', {
          method: config.method?.toUpperCase(),
          url: `${config.baseURL}${config.url}`,
          headers: {
            ...config.headers,
            Authorization: config.headers.Authorization ? `Bearer ${token?.substring(0, 20)}...` : 'Not set'
          },
        });

        return config;
      },
      (error: AxiosError) => {
        console.error('❌ Request Error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.instance.interceptors.response.use(
      (response: AxiosResponse) => {
        console.log('✅ API Response:', {
          status: response.status,
          url: response.config.url,
          data: response.data,
        });
        return response;
      },
      async (error: AxiosError) => {
        const originalRequest = error.config as AxiosRequestConfig & { _retry?: boolean };
        
        console.error('❌ API Error:', {
          status: error.response?.status,
          url: error.config?.url,
          message: error.message,
          data: error.response?.data,
        });

        // Handle 401 Unauthorized
        if (error.response?.status === 401 && !originalRequest._retry) {
          originalRequest._retry = true;

          try {
            console.log('🔄 Attempting token refresh...');
            
            // Try to refresh the token
            const refreshToken = this.getRefreshToken();
            if (refreshToken) {
              const refreshResponse = await this.instance.post('/auth/refresh', {
                refreshToken: refreshToken
              }, {
                _retry: true, // Prevent infinite loop
              } as any);

              if (refreshResponse.status === 200) {
                console.log('✅ Token refreshed successfully');
                
                // Update the stored token
                const newToken = refreshResponse.data.accessToken;
                if (newToken) {
                  this.setAuthToken(newToken);
                  
                  // Update the authorization header for the retry
                  if (originalRequest.headers) {
                    originalRequest.headers.Authorization = `Bearer ${newToken}`;
                  }
                  
                  // Retry the original request
                  return this.instance(originalRequest);
                }
              }
            } else {
              console.log('❌ No refresh token available');
              this.handleAuthenticationFailure();
            }
          } catch (refreshError) {
            console.error('❌ Token refresh failed:', refreshError);
            this.handleAuthenticationFailure();
          }
        } else if (error.response?.status === 401) {
          // If retry failed or no refresh available
          this.handleAuthenticationFailure();
        }

        // Transform error to our ApiError interface
        const apiError: ApiError = {
          message: error.response?.data?.message || error.message || 'An error occurred',
          status: error.response?.status || 500,
        };

        return Promise.reject(apiError);
      }
    );
  }

  // Helper method to get auth token from multiple sources
  private getAuthToken(): string | null {
    if (typeof window === 'undefined') return null;

    // Try to get from cookie first
    let token = this.getCookieValue('accessToken');
    
    // If not in cookie, try localStorage (fallback)
    if (!token) {
      try {
        const authStorage = localStorage.getItem('auth-storage');
        if (authStorage) {
          const parsed = JSON.parse(authStorage);
          token = parsed.state?.accessToken || null;
        }
      } catch (e) {
        console.log('Failed to parse auth storage:', e);
      }
    }

    return token;
  }

  // Helper method to get refresh token
  private getRefreshToken(): string | null {
    if (typeof window === 'undefined') return null;

    // Try to get from cookie first
    let refreshToken = this.getCookieValue('refreshToken');
    
    // If not in cookie, try localStorage (fallback)
    if (!refreshToken) {
      try {
        const authStorage = localStorage.getItem('auth-storage');
        if (authStorage) {
          const parsed = JSON.parse(authStorage);
          refreshToken = parsed.state?.refreshToken || null;
        }
      } catch (e) {
        console.log('Failed to parse auth storage:', e);
      }
    }

    return refreshToken;
  }

  // Helper method to set auth token
  private setAuthToken(token: string): void {
    if (typeof window === 'undefined') return;

    // Set in cookie
    document.cookie = `accessToken=${token}; path=/; max-age=${15 * 60}`; // 15 minutes
    
    // Also update localStorage if it exists
    try {
      const authStorage = localStorage.getItem('auth-storage');
      if (authStorage) {
        const parsed = JSON.parse(authStorage);
        if (parsed.state) {
          parsed.state.accessToken = token;
          localStorage.setItem('auth-storage', JSON.stringify(parsed));
        }
      }
    } catch (e) {
      console.log('Failed to update auth storage:', e);
    }
  }

  private handleAuthenticationFailure(): void {
    console.log('🚪 Authentication failed - redirecting to login');
    
    if (typeof window !== 'undefined') {
      // Clear auth cookies
      this.deleteCookie('accessToken');
      this.deleteCookie('refreshToken');
      
      // Clear localStorage auth data
      localStorage.removeItem('auth-storage');
      
      // Get current path to redirect back after login
    //   const currentPath = window.location.pathname + window.location.search;
    //   const loginUrl = currentPath === '/auth/login' ? '/auth/login' : `/auth/login?redirect=${encodeURIComponent(currentPath)}`;
      
     
    //   window.location.href = loginUrl;
    }
  }

  private getCookieValue(name: string): string | null {
    if (typeof window === 'undefined') return null;
    
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) {
      const cookieValue = parts.pop()?.split(';').shift();
      return cookieValue || null;
    }
    return null;
  }

  private deleteCookie(name: string): void {
    if (typeof window !== 'undefined') {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    }
  }

  // Public methods to use the axios instance
  public async get<T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.instance.get<T>(url, config);
  }

  public async post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.instance.post<T>(url, data, config);
  }

  public async put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.instance.put<T>(url, data, config);
  }

  public async patch<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.instance.patch<T>(url, data, config);
  }

  public async delete<T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> {
    return this.instance.delete<T>(url, config);
  }

  // Method to manually set authorization token (useful after login)
  public setAuthorizationToken(token: string): void {
    this.setAuthToken(token);
  }

  // Method to manually clear authorization token (useful for logout)
  public clearAuthorizationToken(): void {
    this.deleteCookie('accessToken');
    this.deleteCookie('refreshToken');
    
    try {
      const authStorage = localStorage.getItem('auth-storage');
      if (authStorage) {
        const parsed = JSON.parse(authStorage);
        if (parsed.state) {
          delete parsed.state.accessToken;
          delete parsed.state.refreshToken;
          localStorage.setItem('auth-storage', JSON.stringify(parsed));
        }
      }
    } catch (e) {
      console.log('Failed to clear auth storage:', e);
    }
  }

  // Get the raw axios instance if needed
  public getInstance(): AxiosInstance {
    return this.instance;
  }
}

// Export singleton instance
export const apiClient = ApiClient.getInstance();
