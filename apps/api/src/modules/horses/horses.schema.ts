import { z } from 'zod';

export const searchHorsesQuerySchema = z.object({
  q: z.string().optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(12),
});

export const horseIdParamSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}$/),
});

export const horseResultsQuerySchema = z.object({
  year: z.coerce.number().int().optional(),
  surface: z.enum(['TURF', 'AW', 'DIRT', 'PSF']).optional(),
  grade: z.enum(['G1', 'G2', 'G3', 'LISTED', 'HANDICAP', 'CLAIMER', 'MAIDEN', 'OTHER']).optional(),
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(50),
});

export type SearchHorsesQuery = z.infer<typeof searchHorsesQuerySchema>;
export type HorseIdParam = z.infer<typeof horseIdParamSchema>;
export type HorseResultsQuery = z.infer<typeof horseResultsQuerySchema>;
