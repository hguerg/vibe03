import type { FastifyInstance } from 'fastify';
import { searchService } from './search.service.js';
import { globalSearchQuerySchema } from './search.schema.js';

export async function searchRoutes(fastify: FastifyInstance) {
  // GET /api/v1/search - Global search
  fastify.get('/', async (request, reply) => {
    const { q } = globalSearchQuerySchema.parse(request.query);
    const results = await searchService.globalSearch(q);
    return results;
  });
}
