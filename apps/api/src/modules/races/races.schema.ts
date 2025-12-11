import { z } from 'zod';

export const searchRacesQuerySchema = z.object({
  q: z.string().optional(),
  grade: z.enum(['G1', 'G2', 'G3', 'LISTED', 'HANDICAP', 'CLAIMER', 'MAIDEN', 'OTHER']).optional(),
  discipline: z.enum(['FLAT', 'JUMP', 'TROT']).optional(),
  country: z.string().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(12),
});

export const raceIdParamSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
});

export type SearchRacesQuery = z.infer<typeof searchRacesQuerySchema>;
export type RaceIdParam = z.infer<typeof raceIdParamSchema>;
