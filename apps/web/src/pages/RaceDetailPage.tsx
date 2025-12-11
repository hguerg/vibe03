import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Ruler } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { GradeBadge } from '@/components/ui/Badge';
import { DataTable } from '@/components/ui/DataTable';
import { Skeleton, SkeletonTable } from '@/components/ui/Skeleton';
import { useRace, useRaceHistory } from '@/hooks/useRaces';
import {
  formatDate,
  formatDistance,
  formatGoing,
  formatSurface,
  formatGrade,
} from '@/lib/utils';
import type { RaceInstance, Result } from '@/types';

export function RaceDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: race, isLoading: isLoadingRace } = useRace(id!);
  const { data: history, isLoading: isLoadingHistory } = useRaceHistory(id!);

  if (isLoadingRace) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-32 w-full" />
        <SkeletonTable rows={5} />
      </div>
    );
  }

  if (!race) {
    return (
      <div className="text-center py-12">
        <p className="text-text-secondary">Course non trouvee</p>
        <Link to="/races">
          <Button variant="outline" className="mt-4">
            Retour aux courses
          </Button>
        </Link>
      </div>
    );
  }

  const disciplineLabel = {
    FLAT: 'Plat',
    JUMP: 'Obstacle',
    TROT: 'Trot',
  };

  interface HistoryItem {
    instance: RaceInstance;
    winner: Result | null;
  }

  const historyColumns = [
    {
      key: 'year',
      header: 'Annee',
      render: (item: HistoryItem) => new Date(item.instance.date).getFullYear(),
    },
    {
      key: 'date',
      header: 'Date',
      render: (item: HistoryItem) => formatDate(item.instance.date),
    },
    {
      key: 'winner',
      header: 'Vainqueur',
      render: (item: HistoryItem) =>
        item.winner ? (
          <Link
            to={`/horses/${item.winner.horse.id}`}
            className="font-medium hover:text-primary"
          >
            {item.winner.horse.name}
          </Link>
        ) : (
          '-'
        ),
    },
    {
      key: 'jockey',
      header: 'Jockey',
      render: (item: HistoryItem) => item.winner?.jockey?.name || '-',
    },
    {
      key: 'distance',
      header: 'Distance',
      render: (item: HistoryItem) => formatDistance(item.instance.distance),
    },
    {
      key: 'going',
      header: 'Terrain',
      render: (item: HistoryItem) => formatGoing(item.instance.going),
    },
    {
      key: 'runners',
      header: 'Partants',
      render: (item: HistoryItem) => item.instance.runnersCount || '-',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Back button */}
      <Link
        to="/races"
        className="inline-flex items-center text-text-secondary hover:text-text-primary"
      >
        <ArrowLeft className="w-4 h-4 mr-1" />
        Retour
      </Link>

      {/* Race header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <GradeBadge grade={race.grade} />
            <h1 className="text-3xl font-bold text-text-primary">{race.name}</h1>
          </div>
          <p className="text-text-secondary">
            {formatGrade(race.grade)} - {disciplineLabel[race.discipline]}
          </p>
        </div>
      </div>

      {/* Info cards */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="py-4 flex items-center gap-3">
            <MapPin className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-text-muted uppercase">Pays</p>
              <p className="font-medium text-text-primary">{race.country}</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-4 flex items-center gap-3">
            <Ruler className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-text-muted uppercase">Distance</p>
              <p className="font-medium text-text-primary">
                {race.distance ? formatDistance(race.distance) : 'Variable'}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-4 flex items-center gap-3">
            <div className="w-5 h-5 bg-primary rounded" />
            <div>
              <p className="text-xs text-text-muted uppercase">Surface</p>
              <p className="font-medium text-text-primary">
                {race.surface ? formatSurface(race.surface) : 'Variable'}
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="py-4 flex items-center gap-3">
            <Calendar className="w-5 h-5 text-primary" />
            <div>
              <p className="text-xs text-text-muted uppercase">Editions</p>
              <p className="font-medium text-text-primary">
                {history?.length || 0}
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* History table */}
      <div>
        <h2 className="text-xl font-semibold text-text-primary mb-4">
          Palmares historique
        </h2>
        {isLoadingHistory ? (
          <SkeletonTable rows={5} />
        ) : (
          <DataTable
            columns={historyColumns}
            data={history || []}
            keyExtractor={(item) => item.instance.id}
            emptyMessage="Aucun historique disponible"
          />
        )}
      </div>
    </div>
  );
}
