import { apiClient, ApiError } from '../../api-client';

export interface FellowshipProgram {
  programId: number;
  programName: string;
  programShortname: string;
  programUrl: string;
  programTitle: string;
  programDescription: string;
  programImage: string;
  programDuration: string;
  batchId: number;
  batchName: string;
  batchStart: string;
  batchEnd: string;
  enrolledDate: string;
  moduleCount: number;
  payStatus: string;
}

export interface FellowshipResponse {
  success: boolean;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  data: FellowshipProgram[];
}

export const fellowshipApi = {
  getCapturedPrograms: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    status?: string;
  }): Promise<FellowshipResponse> => {
    try {
      const searchParams = new URLSearchParams();
      
      if (params?.page) searchParams.append('page', params.page.toString());
      if (params?.limit) searchParams.append('limit', params.limit.toString());
      if (params?.search) searchParams.append('search', params.search);
      if (params?.status && params.status !== 'All Programs') {
        searchParams.append('status', params.status.toLowerCase());
      }

      const url = `/fellowship/captured-programs${searchParams.toString() ? `?${searchParams.toString()}` : ''}`;
      const response = await apiClient.get<FellowshipResponse>(url);
      
      return response.data;
    } catch (error) {
      throw error as ApiError;
    }
  },

  // Add more fellowship-related API methods here
  getProgramById: async (programId: number): Promise<FellowshipProgram> => {
    try {
      const response = await apiClient.get<{ data: FellowshipProgram }>(`/fellowship/programs/${programId}`);
      return response.data.data;
    } catch (error) {
      throw error as ApiError;
    }
  },

  enrollInProgram: async (programId: number): Promise<{ success: boolean; message: string }> => {
    try {
      const response = await apiClient.post<{ success: boolean; message: string }>(`/fellowship/enroll/${programId}`);
      return response.data;
    } catch (error) {
      throw error as ApiError;
    }
  },

  // Add more methods as needed...
};
