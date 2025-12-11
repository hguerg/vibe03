import type { FastifyInstance } from 'fastify';
import { horsesService } from './horses.service.js';
import {
  searchHorsesQuerySchema,
  horseIdParamSchema,
  horseResultsQuerySchema,
} from './horses.schema.js';

export async function horsesRoutes(fastify: FastifyInstance) {
  // GET /api/v1/horses - Search horses
  fastify.get('/', async (request, reply) => {
    const query = searchHorsesQuerySchema.parse(request.query);
    const result = await horsesService.search(query);
    return result;
  });

  // GET /api/v1/horses/:id - Get horse by ID
  fastify.get('/:id', async (request, reply) => {
    const { id } = horseIdParamSchema.parse(request.params);
    const horse = await horsesService.getById(id);

    if (!horse) {
      return reply.notFound('Horse not found');
    }

    return horse;
  });

  // GET /api/v1/horses/:id/results - Get horse results
  fastify.get('/:id/results', async (request, reply) => {
    const { id } = horseIdParamSchema.parse(request.params);
    const query = horseResultsQuerySchema.parse(request.query);

    // Check if horse exists
    const horse = await horsesService.getById(id);
    if (!horse) {
      return reply.notFound('Horse not found');
    }

    const results = await horsesService.getResults(id, query);
    return results;
  });
}
