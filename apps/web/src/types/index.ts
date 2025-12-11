// Enums
export type Sex = 'MALE' | 'FEMALE' | 'GELDING';
export type Discipline = 'FLAT' | 'JUMP' | 'TROT';
export type RaceGrade = 'G1' | 'G2' | 'G3' | 'LISTED' | 'HANDICAP' | 'CLAIMER' | 'MAIDEN' | 'OTHER';
export type Surface = 'TURF' | 'AW' | 'DIRT' | 'PSF';
export type GoingCode = 'FIRM' | 'GOOD_TO_FIRM' | 'GOOD' | 'GOOD_TO_SOFT' | 'SOFT' | 'HEAVY' | 'STANDARD';
export type ResultStatus = 'FINISHED' | 'FELL' | 'PULLED_UP' | 'UNSEATED' | 'DISQUALIFIED' | 'NON_RUNNER';
export type PersonRole = 'JOCKEY' | 'TRAINER' | 'OWNER' | 'BREEDER';

// Entities
export interface Horse {
  id: string;
  name: string;
  sex: Sex;
  birthYear: number;
  color?: string;
  sire?: Horse;
  dam?: Horse;
  damSire?: Horse;
  trainer?: Person;
  owner?: Person;
  breeder?: Person;
  country: string;
  createdAt: string;
  updatedAt: string;
}

export interface Person {
  id: string;
  name: string;
  role: PersonRole;
  country?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Racecourse {
  id: string;
  name: string;
  country: string;
  city?: string;
  surface: Surface;
  createdAt: string;
  updatedAt: string;
}

export interface Meeting {
  id: string;
  date: string;
  racecourse: Racecourse;
  createdAt: string;
  updatedAt: string;
}

export interface RaceDefinition {
  id: string;
  name: string;
  grade: RaceGrade;
  discipline: Discipline;
  country: string;
  distance?: number;
  surface?: Surface;
  createdAt: string;
  updatedAt: string;
}

export interface RaceInstance {
  id: string;
  raceDefinition: RaceDefinition;
  meeting: Meeting;
  date: string;
  distance: number;
  surface: Surface;
  going: GoingCode;
  prize?: number;
  runnersCount?: number;
  createdAt: string;
  updatedAt: string;
}

export interface Result {
  id: string;
  horse: Horse;
  raceInstance: RaceInstance;
  jockey?: Person;
  position?: number;
  status: ResultStatus;
  weight?: number;
  draw?: number;
  beatenDistance?: number;
  startingPrice?: number;
  rating?: number;
  createdAt: string;
  updatedAt: string;
}

// API Response types
export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface HorseSearchResult {
  id: string;
  name: string;
  sex: Sex;
  birthYear: number;
  trainer?: string;
  country: string;
}

export interface RaceSearchResult {
  id: string;
  name: string;
  grade: RaceGrade;
  country: string;
  discipline: Discipline;
}

export interface SearchResult {
  horses: HorseSearchResult[];
  races: RaceSearchResult[];
}

// Filter types
export interface HorseResultsFilter {
  year?: number;
  surface?: Surface;
  distance?: { min?: number; max?: number };
  grade?: RaceGrade;
}

export interface RaceFilter {
  country?: string;
  grade?: RaceGrade;
  discipline?: Discipline;
}
