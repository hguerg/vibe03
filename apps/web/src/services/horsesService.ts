import { api } from './api';
import type { Horse, HorseSearchResult, Result, PaginatedResponse } from '@/types';

export const horsesService = {
  search: async (
    query: string,
    page: number = 1,
    limit: number = 12
  ): Promise<PaginatedResponse<HorseSearchResult>> => {
    return api.get<PaginatedResponse<HorseSearchResult>>('/horses', {
      q: query,
      page,
      limit,
    });
  },

  getById: async (id: string): Promise<Horse> => {
    return api.get<Horse>(`/horses/${id}`);
  },

  getResults: async (
    id: string,
    filters?: {
      year?: number;
      surface?: string;
      grade?: string;
    }
  ): Promise<PaginatedResponse<Result>> => {
    return api.get<PaginatedResponse<Result>>(`/horses/${id}/results`, filters);
  },

  exportResults: async (id: string): Promise<Blob> => {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1'}/horses/${id}/results/export`
    );
    if (!response.ok) {
      throw new Error('Failed to export results');
    }
    return response.blob();
  },
};
