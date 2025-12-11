import { useQuery } from '@tanstack/react-query';
import { horsesService } from '@/services/horsesService';

export function useHorseSearch(query: string, page: number = 1) {
  return useQuery({
    queryKey: ['horses', 'search', query, page],
    queryFn: () => horsesService.search(query, page),
    enabled: query.length > 0,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useHorse(id: string) {
  return useQuery({
    queryKey: ['horses', id],
    queryFn: () => horsesService.getById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

export function useHorseResults(
  id: string,
  filters?: {
    year?: number;
    surface?: string;
    grade?: string;
  }
) {
  return useQuery({
    queryKey: ['horses', id, 'results', filters],
    queryFn: () => horsesService.getResults(id, filters),
    enabled: !!id,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
