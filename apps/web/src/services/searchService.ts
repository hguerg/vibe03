import { api } from './api';
import type { SearchResult } from '@/types';

export const searchService = {
  globalSearch: async (query: string): Promise<SearchResult> => {
    return api.get<SearchResult>('/search', { q: query });
  },
};
