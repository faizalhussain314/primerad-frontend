import { create } from 'zustand';
import { fellowshipApi, FellowshipProgram,  } from '@/lib/api/fellowship/fellowship.api';
import { ApiError } from '../lib/api-client';

interface FellowshipState {
  programs: FellowshipProgram[];
  isLoading: boolean;
  error: string | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  } | null;
  searchQuery: string;
  filterStatus: string;
  sortBy: string;

  // Actions
  fetchPrograms: (params?: { page?: number; limit?: number }) => Promise<void>;
  setSearchQuery: (query: string) => void;
  setFilterStatus: (status: string) => void;
  setSortBy: (sortBy: string) => void;
  clearError: () => void;
  refreshPrograms: () => Promise<void>;
}

export const useFellowshipStore = create<FellowshipState>((set, get) => ({
  programs: [],
  isLoading: false,
  error: null,
  pagination: null,
  searchQuery: '',
  filterStatus: 'All Programs',
  sortBy: 'Recently Accessed',

  fetchPrograms: async (params = {}) => {
    const { searchQuery, filterStatus } = get();
    set({ isLoading: true, error: null });

    try {
      const response = await fellowshipApi.getCapturedPrograms({
        page: params.page || 1,
        limit: params.limit || 10,
        search: searchQuery || undefined,
        status: filterStatus !== 'All Programs' ? filterStatus : undefined,
      });

      set({
        programs: response.data,
        pagination: response.pagination,
        isLoading: false,
        error: null,
      });
    } catch (error) {
      const apiError = error as ApiError;
      set({
        isLoading: false,
        error: apiError.message,
        programs: [],
        pagination: null,
      });
    }
  },

  setSearchQuery: (query: string) => {
    set({ searchQuery: query });
  },

  setFilterStatus: (status: string) => {
    set({ filterStatus: status });
  },

  setSortBy: (sortBy: string) => {
    set({ sortBy });
  },

  clearError: () => {
    set({ error: null });
  },

  refreshPrograms: async () => {
    const { pagination } = get();
    await get().fetchPrograms({
      page: pagination?.page || 1,
      limit: pagination?.limit || 10,
    });
  },
}));
