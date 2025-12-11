import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchInput } from '@/components/ui/SearchInput';
import { Pagination } from '@/components/ui/Pagination';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { HorseCard } from '@/components/horse/HorseCard';
import { useHorseSearch } from '@/hooks/useHorses';

export function HorsesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialPage = parseInt(searchParams.get('page') || '1', 10);

  const [query, setQuery] = useState(initialQuery);
  const [page, setPage] = useState(initialPage);

  const { data, isLoading } = useHorseSearch(query, page);

  const handleSearch = (value: string) => {
    setQuery(value);
    setPage(1);
    if (value) {
      setSearchParams({ q: value });
    } else {
      setSearchParams({});
    }
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    if (query) {
      setSearchParams({ q: query, page: String(newPage) });
    } else {
      setSearchParams({ page: String(newPage) });
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          Recherche de chevaux
        </h1>
        <p className="text-text-secondary">
          Recherchez un cheval par son nom pour consulter sa fiche complete.
        </p>
      </div>

      <SearchInput
        placeholder="Nom du cheval..."
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        onClear={() => handleSearch('')}
      />

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : data?.data.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-text-secondary">
            {query
              ? `Aucun cheval trouve pour "${query}"`
              : 'Commencez a taper pour rechercher un cheval'}
          </p>
        </div>
      ) : (
        <>
          <p className="text-sm text-text-muted">
            {data?.meta.total} resultat(s) trouve(s)
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data?.data.map((horse) => (
              <HorseCard key={horse.id} horse={horse} />
            ))}
          </div>
          {data && data.meta.totalPages > 1 && (
            <Pagination
              page={page}
              totalPages={data.meta.totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </div>
  );
}
