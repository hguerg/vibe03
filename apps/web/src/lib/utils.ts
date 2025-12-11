import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDate(date: string | Date): string {
  const d = new Date(date);
  return d.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function formatDistance(meters: number): string {
  return `${meters}m`;
}

export function formatPosition(position: number | undefined | null): string {
  if (position === null || position === undefined) return '-';
  if (position === 1) return '1er';
  return `${position}e`;
}

export function formatSex(sex: string): string {
  const sexLabels: Record<string, string> = {
    MALE: 'Male',
    FEMALE: 'Femelle',
    GELDING: 'Hongre',
  };
  return sexLabels[sex] || sex;
}

export function formatGoing(going: string): string {
  const goingLabels: Record<string, string> = {
    FIRM: 'Ferme',
    GOOD_TO_FIRM: 'Bon-Ferme',
    GOOD: 'Bon',
    GOOD_TO_SOFT: 'Bon-Souple',
    SOFT: 'Souple',
    HEAVY: 'Lourd',
    STANDARD: 'Standard',
  };
  return goingLabels[going] || going;
}

export function formatSurface(surface: string): string {
  const surfaceLabels: Record<string, string> = {
    TURF: 'Gazon',
    AW: 'All-weather',
    DIRT: 'Dirt',
    PSF: 'PSF',
  };
  return surfaceLabels[surface] || surface;
}

export function formatGrade(grade: string): string {
  const gradeLabels: Record<string, string> = {
    G1: 'Groupe 1',
    G2: 'Groupe 2',
    G3: 'Groupe 3',
    LISTED: 'Listed',
    HANDICAP: 'Handicap',
    CLAIMER: 'Claimer',
    MAIDEN: 'Maiden',
    OTHER: 'Autre',
  };
  return gradeLabels[grade] || grade;
}

export function getHorseAge(birthYear: number): number {
  return new Date().getFullYear() - birthYear;
}

export function formatBeatenDistance(distance: number | undefined | null): string {
  if (distance === null || distance === undefined) return '-';
  if (distance === 0) return '-';
  if (distance < 1) return `${(distance * 4).toFixed(0)} nez`;
  return `${distance.toFixed(1)} L`;
}
