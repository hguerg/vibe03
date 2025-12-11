import { useQuery } from '@tanstack/react-query';
import { racesService } from '@/services/racesService';
import type { RaceGrade, Discipline } from '@/types';

interface UseRaceSearchParams {
  query?: string;
  grade?: RaceGrade;
  discipline?: Discipline;
  country?: string;
  page?: number;
}

export function useRaceSearch(params: UseRaceSearchParams) {
  return useQuery({
    queryKey: ['races', 'search', params],
    queryFn: () => racesService.search(params),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}

export function useRace(id: string) {
  return useQuery({
    queryKey: ['races', id],
    queryFn: () => racesService.getById(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
}

export function useRaceHistory(id: string) {
  return useQuery({
    queryKey: ['races', id, 'history'],
    queryFn: () => racesService.getHistory(id),
    enabled: !!id,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
