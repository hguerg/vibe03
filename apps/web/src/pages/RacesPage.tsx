import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SearchInput } from '@/components/ui/SearchInput';
import { Select } from '@/components/ui/Select';
import { Pagination } from '@/components/ui/Pagination';
import { SkeletonCard } from '@/components/ui/Skeleton';
import { RaceCard } from '@/components/race/RaceCard';
import { useRaceSearch } from '@/hooks/useRaces';
import type { RaceGrade, Discipline } from '@/types';

const gradeOptions = [
  { value: '', label: 'Tous les grades' },
  { value: 'G1', label: 'Groupe 1' },
  { value: 'G2', label: 'Groupe 2' },
  { value: 'G3', label: 'Groupe 3' },
  { value: 'LISTED', label: 'Listed' },
];

const disciplineOptions = [
  { value: '', label: 'Toutes disciplines' },
  { value: 'FLAT', label: 'Plat' },
  { value: 'JUMP', label: 'Obstacle' },
  { value: 'TROT', label: 'Trot' },
];

export function RacesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') || '';
  const initialGrade = (searchParams.get('grade') as RaceGrade) || '';
  const initialDiscipline = (searchParams.get('discipline') as Discipline) || '';
  const initialPage = parseInt(searchParams.get('page') || '1', 10);

  const [query, setQuery] = useState(initialQuery);
  const [grade, setGrade] = useState<RaceGrade | ''>(initialGrade);
  const [discipline, setDiscipline] = useState<Discipline | ''>(initialDiscipline);
  const [page, setPage] = useState(initialPage);

  const { data, isLoading } = useRaceSearch({
    query,
    grade: grade || undefined,
    discipline: discipline || undefined,
    page,
  });

  const updateSearchParams = (updates: Record<string, string>) => {
    const params: Record<string, string> = {};
    if (query || updates.q) params.q = updates.q ?? query;
    if (grade || updates.grade) params.grade = updates.grade ?? grade;
    if (discipline || updates.discipline) params.discipline = updates.discipline ?? discipline;
    if (page > 1 || updates.page) params.page = updates.page ?? String(page);
    setSearchParams(params);
  };

  const handleSearch = (value: string) => {
    setQuery(value);
    setPage(1);
    updateSearchParams({ q: value, page: '1' });
  };

  const handleGradeChange = (value: string) => {
    setGrade(value as RaceGrade | '');
    setPage(1);
    updateSearchParams({ grade: value, page: '1' });
  };

  const handleDisciplineChange = (value: string) => {
    setDiscipline(value as Discipline | '');
    setPage(1);
    updateSearchParams({ discipline: value, page: '1' });
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
    updateSearchParams({ page: String(newPage) });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-text-primary mb-2">
          Courses Pattern
        </h1>
        <p className="text-text-secondary">
          Explorez les courses de Groupe et Listed avec leur palmares historique.
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <SearchInput
            placeholder="Nom de la course..."
            value={query}
            onChange={(e) => handleSearch(e.target.value)}
            onClear={() => handleSearch('')}
          />
        </div>
        <div className="w-full sm:w-48">
          <Select
            options={gradeOptions}
            value={grade}
            onChange={(e) => handleGradeChange(e.target.value)}
          />
        </div>
        <div className="w-full sm:w-48">
          <Select
            options={disciplineOptions}
            value={discipline}
            onChange={(e) => handleDisciplineChange(e.target.value)}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : data?.data.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-text-secondary">
            Aucune course trouvee avec ces criteres
          </p>
        </div>
      ) : (
        <>
          <p className="text-sm text-text-muted">
            {data?.meta.total} course(s) trouvee(s)
          </p>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {data?.data.map((race) => (
              <RaceCard key={race.id} race={race} />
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
