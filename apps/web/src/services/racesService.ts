import { api } from './api';
import type {
  RaceDefinition,
  RaceSearchResult,
  RaceInstance,
  Result,
  PaginatedResponse,
  RaceGrade,
  Discipline,
} from '@/types';

interface RaceSearchParams {
  query?: string;
  grade?: RaceGrade;
  discipline?: Discipline;
  country?: string;
  page?: number;
  limit?: number;
}

interface RaceHistoryItem {
  instance: RaceInstance;
  winner: Result | null;
}

export const racesService = {
  search: async (params: RaceSearchParams): Promise<PaginatedResponse<RaceSearchResult>> => {
    return api.get<PaginatedResponse<RaceSearchResult>>('/races', {
      q: params.query,
      grade: params.grade,
      discipline: params.discipline,
      country: params.country,
      page: params.page || 1,
      limit: params.limit || 12,
    });
  },

  getById: async (id: string): Promise<RaceDefinition> => {
    return api.get<RaceDefinition>(`/races/${id}`);
  },

  getHistory: async (id: string): Promise<RaceHistoryItem[]> => {
    return api.get<RaceHistoryItem[]>(`/races/${id}/history`);
  },
};
