import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchInput } from '@/components/ui/SearchInput';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { HorseCard } from '@/components/horse/HorseCard';
import { RaceCard } from '@/components/race/RaceCard';
import { useGlobalSearch } from '@/hooks/useSearch';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQuery);

  const { data, isLoading } = useGlobalSearch(query);

  useEffect(() => {
    const q = searchParams.get('q');
    if (q && q !== query) {
      setQuery(q);
    }
  }, [searchParams, query]);

  const handleSearch = (value: string) => {
    setQuery(value);
    if (value) {
      setSearchParams({ q: value });
    } else {
      setSearchParams({});
    }
  };

  const hasResults = data && (data.horses.length > 0 || data.races.length > 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          Recherche globale
        </h1>
        <p className="text-text-secondary">
          Recherchez des chevaux et des courses en une seule recherche.
        </p>
      </div>

      <SearchInput
        placeholder="Rechercher un cheval ou une course..."
        value={query}
        onChange={(e) => handleSearch(e.target.value)}
        onClear={() => handleSearch('')}
        autoFocus
      />

      {isLoading ? (
        <div className="space-y-8">
          <div>
            <div className="h-6 bg-gray-200 rounded w-32 mb-4" />
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </div>
        </div>
      ) : !query ? (
        <div className="text-center py-12">
          <p className="text-text-secondary">
            Commencez a taper pour rechercher
          </p>
        </div>
      ) : !hasResults ? (
        <div className="text-center py-12">
          <p className="text-text-secondary">
            Aucun resultat pour "{query}"
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Horses results */}
          {data.horses.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-text-primary mb-4">
                Chevaux ({data.horses.length})
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {data.horses.map((horse) => (
                  <HorseCard key={horse.id} horse={horse} />
                ))}
              </div>
            </section>
          )}

          {/* Races results */}
          {data.races.length > 0 && (
            <section>
              <h2 className="text-lg font-semibold text-text-primary mb-4">
                Courses ({data.races.length})
              </h2>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {data.races.map((race) => (
                  <RaceCard key={race.id} race={race} />
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </div>
  );
}
