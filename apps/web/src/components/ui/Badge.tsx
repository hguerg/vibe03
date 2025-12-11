import { cn } from '@/lib/utils';
import type { HTMLAttributes, ReactNode } from 'react';
import type { RaceGrade } from '@/types';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'error' | 'warning' | 'info';
  children: ReactNode;
}

export function Badge({ variant = 'default', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        {
          'bg-gray-100 text-text-secondary': variant === 'default',
          'bg-success/10 text-success': variant === 'success',
          'bg-error/10 text-error': variant === 'error',
          'bg-warning/10 text-warning': variant === 'warning',
          'bg-info/10 text-info': variant === 'info',
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

interface GradeBadgeProps {
  grade: RaceGrade;
  className?: string;
}

export function GradeBadge({ grade, className }: GradeBadgeProps) {
  const gradeConfig: Record<RaceGrade, { label: string; className: string }> = {
    G1: { label: 'G1', className: 'bg-grade-g1 text-text-primary font-bold' },
    G2: { label: 'G2', className: 'bg-grade-g2 text-white' },
    G3: { label: 'G3', className: 'bg-grade-g3 text-white' },
    LISTED: { label: 'Listed', className: 'bg-grade-listed text-white' },
    HANDICAP: { label: 'Hcp', className: 'bg-gray-500 text-white' },
    CLAIMER: { label: 'Clm', className: 'bg-gray-400 text-white' },
    MAIDEN: { label: 'Mdn', className: 'bg-gray-300 text-text-primary' },
    OTHER: { label: 'Autre', className: 'bg-gray-200 text-text-secondary' },
  };

  const config = gradeConfig[grade];

  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded text-xs font-medium',
        config.className,
        className
      )}
    >
      {config.label}
    </span>
  );
}
