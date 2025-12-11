import 'dotenv/config';
import Fastify from 'fastify';
import cors from '@fastify/cors';
import sensible from '@fastify/sensible';
import { prisma } from './config/database.js';
import { horsesRoutes } from './modules/horses/horses.routes.js';
import { racesRoutes } from './modules/races/races.routes.js';
import { searchRoutes } from './modules/search/search.routes.js';

const fastify = Fastify({
  logger: true,
});

// Plugins
await fastify.register(cors, {
  origin: true,
});
await fastify.register(sensible);

// Routes
await fastify.register(horsesRoutes, { prefix: '/api/v1/horses' });
await fastify.register(racesRoutes, { prefix: '/api/v1/races' });
await fastify.register(searchRoutes, { prefix: '/api/v1/search' });

// Health check
fastify.get('/health', async () => {
  return { status: 'ok', timestamp: new Date().toISOString() };
});

// Root
fastify.get('/', async () => {
  return {
    name: 'EquiPerformance API',
    version: '1.0.0',
    documentation: '/api/v1',
  };
});

// Graceful shutdown
const shutdown = async () => {
  await prisma.$disconnect();
  await fastify.close();
  process.exit(0);
};

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

// Start server
const start = async () => {
  try {
    const port = parseInt(process.env.PORT || '3000', 10);
    await fastify.listen({ port, host: '0.0.0.0' });
    console.log(`Server listening on http://localhost:${port}`);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();
