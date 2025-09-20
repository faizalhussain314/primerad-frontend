import { apiClient, ApiError } from '../../api-client';

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  name: string;
  email: string;
  role: string;
  designation: string;
}

export interface User {
  name: string;
  email: string;
  role: string;
  designation: string;
}

export interface SignupRequest {
  salutation: string;
  fname: string;
  lname: string;
  email: string;
  mobile: number;
  password: string;
  designation: string;
}

export interface SignupResponse {
  id: number;
  email: string;
  message: string;
}

export const authApi = {
  login: async (credentials: LoginRequest): Promise<User> => {
    try {
      const response = await apiClient.post<LoginResponse>('/auth/login', credentials);
      
      // Set cookies manually (until backend implements httpOnly cookies)
      if (typeof window !== 'undefined') {
        document.cookie = `accessToken=${response.data.accessToken}; path=/; max-age=${15 * 60}`; // 15 minutes
        document.cookie = `refreshToken=${response.data.refreshToken}; path=/; max-age=${7 * 24 * 60 * 60}`; // 7 days
      }
      
      const userData: User = {
        name: response.data.name,
        email: response.data.email,
        role: response.data.role,
        designation: response.data.designation,
      };
      
      return userData;
    } catch (error) {
      throw error as ApiError;
    }
  },

  logout: async (): Promise<void> => {
    try {
      await apiClient.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear cookies
      if (typeof window !== 'undefined') {
        document.cookie = 'accessToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
        document.cookie = 'refreshToken=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
      }
    }
  },

  signup: async (userData: SignupRequest): Promise<SignupResponse> => {
    try {
      const signupData = {
        salutation: userData.salutation,
        fname: userData.fname,
        lname: userData.lname,
        email: userData.email,
        mobile: userData.mobile,
        designation: userData.designation,
        password: userData.password,
        profilePicture: null,
        mobileVerified: "1",
        role: "user",
        age: 25,
        status: "active",
        address: null,
        city: null,
        state: null,
        country: null,
        zipCode: null,
        institution: "",
        medboard: "",
        mednumber: "",
        gstin: "",
        gstEntityName: "",
        refCode: "",
        firstRegistration: "",
        batchId: 0,
        emailVerified: "0",
        gstCheck: "0",
        complete: "0",
        createdDate: new Date().toISOString(),
        updatedDate: new Date().toISOString(),
        lastLogin: null,
        loginAttempts: 0,
        isDeleted: "0",
        refreshToken: "valid-refresh-token"
      };

      const response = await apiClient.post<SignupResponse>('/users', signupData);
      return response.data;
    } catch (error) {
      throw error as ApiError;
    }
  },

  getProfile: async (): Promise<User> => {
    try {
      const response = await apiClient.get<User>('/auth/profile');
      return response.data;
    } catch (error) {
      throw error as ApiError;
    }
  },

  validateToken: async (): Promise<boolean> => {
    try {
      await apiClient.get('/auth/validate');
      return true;
    } catch (error) {
      return false;
    }
  },
};
