import type { FastifyInstance } from 'fastify';
import { racesService } from './races.service.js';
import { searchRacesQuerySchema, raceIdParamSchema } from './races.schema.js';

export async function racesRoutes(fastify: FastifyInstance) {
  // GET /api/v1/races - Search races
  fastify.get('/', async (request, reply) => {
    const query = searchRacesQuerySchema.parse(request.query);
    const result = await racesService.search(query);
    return result;
  });

  // GET /api/v1/races/:id - Get race by ID
  fastify.get('/:id', async (request, reply) => {
    const { id } = raceIdParamSchema.parse(request.params);
    const race = await racesService.getById(id);

    if (!race) {
      return reply.notFound('Race not found');
    }

    return race;
  });

  // GET /api/v1/races/:id/history - Get race history (palmares)
  fastify.get('/:id/history', async (request, reply) => {
    const { id } = raceIdParamSchema.parse(request.params);

    // Check if race exists
    const race = await racesService.getById(id);
    if (!race) {
      return reply.notFound('Race not found');
    }

    const history = await racesService.getHistory(id);
    return history;
  });
}
