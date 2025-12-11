import { z } from 'zod';

export const globalSearchQuerySchema = z.object({
  q: z.string().min(2),
});

export type GlobalSearchQuery = z.infer<typeof globalSearchQuerySchema>;
