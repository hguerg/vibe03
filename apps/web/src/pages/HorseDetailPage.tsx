import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Download, User, Flag } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { GradeBadge } from '@/components/ui/Badge';
import { DataTable } from '@/components/ui/DataTable';
import { Skeleton, SkeletonTable } from '@/components/ui/Skeleton';
import { useHorse, useHorseResults } from '@/hooks/useHorses';
import {
  formatDate,
  formatPosition,
  formatSex,
  formatDistance,
  formatGoing,
  formatSurface,
  getHorseAge,
} from '@/lib/utils';
import type { Result } from '@/types';

export function HorseDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: horse, isLoading: isLoadingHorse } = useHorse(id!);
  const { data: results, isLoading: isLoadingResults } = useHorseResults(id!);

  if (isLoadingHorse) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid md:grid-cols-3 gap-6">
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
          <Skeleton className="h-48" />
        </div>
        <SkeletonTable rows={5} />
      </div>
    );
  }

  if (!horse) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary">Cheval non trouve</p>
        <Link to="/horses">
          <Button variant="outline" className="mt-4">
            Retour a la recherche
          </Button>
        </Link>
      </div>
    );
  }

  const resultColumns = [
    {
      key: 'date',
      header: 'Date',
      render: (r: Result) => formatDate(r.raceInstance.date),
    },
    {
      key: 'race',
      header: 'Course',
      render: (r: Result) => (
        <div className="flex items-center gap-2">
          <GradeBadge grade={r.raceInstance.raceDefinition.grade} />
          <Link
            to={`/races/${r.raceInstance.raceDefinition.id}`}
            className="hover:text-primary"
          >
            {r.raceInstance.raceDefinition.name}
          </Link>
        </div>
      ),
    },
    {
      key: 'position',
      header: 'Pos.',
      render: (r: Result) => (
        <span className={r.position === 1 ? 'font-bold text-success' : ''}>
          {formatPosition(r.position)}
        </span>
      ),
    },
    {
      key: 'distance',
      header: 'Distance',
      render: (r: Result) => formatDistance(r.raceInstance.distance),
    },
    {
      key: 'surface',
      header: 'Terrain',
      render: (r: Result) => (
        <span>
          {formatSurface(r.raceInstance.surface)} ({formatGoing(r.raceInstance.going)})
        </span>
      ),
    },
    {
      key: 'jockey',
      header: 'Jockey',
      render: (r: Result) => r.jockey?.name || '-',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Link to="/horses" className="inline-flex items-center text-text-secondary hover:text-text-primary">
        <ArrowLeft className="w-4 h-4 mr-1" />
        Retour
      </Link>

      {/* Horse header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">{horse.name}</h1>
          <p className="text-text-secondary mt-1">
            {formatSex(horse.sex)} - {getHorseAge(horse.birthYear)} ans ({horse.birthYear})
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export CSV
        </Button>
      </div>

      {/* Info cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Pedigree */}
        <Card>
          <CardHeader>
            <CardTitle>Pedigree</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-xs text-text-muted uppercase">Pere (Sire)</p>
              <p className="font-medium text-text-primary">
                {horse.sire?.name || 'Inconnu'}
              </p>
            </div>
            <div>
              <p className="text-xs text-text-muted uppercase">Mere (Dam)</p>
              <p className="font-medium text-text-primary">
                {horse.dam?.name || 'Inconnu'}
              </p>
            </div>
            <div>
              <p className="text-xs text-text-muted uppercase">Pere de mere (Dam Sire)</p>
              <p className="font-medium text-text-primary">
                {horse.damSire?.name || 'Inconnu'}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Connections */}
        <Card>
          <CardHeader>
            <CardTitle>Connexions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-text-muted" />
              <div>
                <p className="text-xs text-text-muted uppercase">Entraineur</p>
                <p className="font-medium text-text-primary">
                  {horse.trainer?.name || 'Inconnu'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-text-muted" />
              <div>
                <p className="text-xs text-text-muted uppercase">Proprietaire</p>
                <p className="font-medium text-text-primary">
                  {horse.owner?.name || 'Inconnu'}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-text-muted" />
              <div>
                <p className="text-xs text-text-muted uppercase">Eleveur</p>
                <p className="font-medium text-text-primary">
                  {horse.breeder?.name || 'Inconnu'}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <Card>
          <CardHeader>
            <CardTitle>Statistiques</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 mb-4">
              <Flag className="w-4 h-4 text-text-muted" />
              <span className="text-sm text-text-secondary">{horse.country}</span>
            </div>
            {results && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-2xl font-bold text-text-primary">
                    {results.data.length}
                  </p>
                  <p className="text-xs text-text-muted">Courses</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-success">
                    {results.data.filter((r) => r.position === 1).length}
                  </p>
                  <p className="text-xs text-text-muted">Victoires</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Results table */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-4">
          Historique des courses
        </h2>
        {isLoadingResults ? (
          <SkeletonTable rows={5} />
        ) : (
          <DataTable
            columns={resultColumns}
            data={results?.data || []}
            keyExtractor={(r) => r.id}
            emptyMessage="Aucun resultat disponible"
          />
        )}
      </div>
    </div>
  );
}
