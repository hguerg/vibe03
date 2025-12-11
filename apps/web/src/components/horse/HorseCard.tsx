import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/Card';
import { formatSex, getHorseAge } from '@/lib/utils';
import type { HorseSearchResult } from '@/types';

interface HorseCardProps {
  horse: HorseSearchResult;
}

export function HorseCard({ horse }: HorseCardProps) {
  return (
    <Link to={`/horses/${horse.id}`}>
      <Card className="hover:border-primary transition-colors">
        <CardContent className="py-4">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="font-semibold text-text-primary hover:text-primary transition-colors">
                {horse.name}
              </h3>
              <p className="text-sm text-text-secondary mt-1">
                {formatSex(horse.sex)} - {getHorseAge(horse.birthYear)} ans ({horse.birthYear})
              </p>
              {horse.trainer && (
                <p className="text-sm text-text-muted mt-1">
                  Entr. {horse.trainer}
                </p>
              )}
            </div>
            <span className="text-xs text-text-muted uppercase">
              {horse.country}
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
