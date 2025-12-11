import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/Card';
import { GradeBadge } from '@/components/ui/Badge';
import type { RaceSearchResult } from '@/types';

interface RaceCardProps {
  race: RaceSearchResult;
}

export function RaceCard({ race }: RaceCardProps) {
  const disciplineLabel = {
    FLAT: 'Plat',
    JUMP: 'Obstacle',
    TROT: 'Trot',
  };

  return (
    <Link to={`/races/${race.id}`}>
      <Card className="hover:border-primary transition-colors">
        <CardContent className="py-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2">
                <GradeBadge grade={race.grade} />
                <h3 className="font-semibold text-text-primary hover:text-primary transition-colors">
                  {race.name}
                </h3>
              </div>
              <p className="text-sm text-text-secondary mt-1">
                {disciplineLabel[race.discipline]}
              </p>
            </div>
            <span className="text-xs text-text-muted uppercase">
              {race.country}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
