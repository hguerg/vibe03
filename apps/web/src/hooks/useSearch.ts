import { useQuery } from '@tanstack/react-query';
import { searchService } from '@/services/searchService';

export function useGlobalSearch(query: string) {
  return useQuery({
    queryKey: ['search', query],
    queryFn: () => searchService.globalSearch(query),
    enabled: query.length >= 2,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
}
