import { prisma } from '../../config/database.js';
import type { SearchRacesQuery } from './races.schema.js';

export const racesService = {
  async search(query: SearchRacesQuery) {
    const { q, grade, discipline, country, page, limit } = query;
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {};

    if (q) {
      where.name = {
        contains: q,
        mode: 'insensitive',
      };
    }
    if (grade) {
      where.grade = grade;
    }
    if (discipline) {
      where.discipline = discipline;
    }
    if (country) {
      where.country = country;
    }

    const [races, total] = await Promise.all([
      prisma.raceDefinition.findMany({
        where,
        select: {
          id: true,
          name: true,
          grade: true,
          discipline: true,
          country: true,
        },
        orderBy: [
          { grade: 'asc' },
          { name: 'asc' },
        ],
        skip,
        take: limit,
      }),
      prisma.raceDefinition.count({ where }),
    ]);

    return {
      data: races,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  async getById(id: string) {
    const race = await prisma.raceDefinition.findUnique({
      where: { id },
    });

    return race;
  },

  async getHistory(id: string) {
    const instances = await prisma.raceInstance.findMany({
      where: { raceDefinitionId: id },
      include: {
        meeting: {
          include: {
            racecourse: true,
          },
        },
        results: {
          where: { position: 1 },
          include: {
            horse: {
              select: {
                id: true,
                name: true,
                sex: true,
                birthYear: true,
              },
            },
            jockey: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
      orderBy: { date: 'desc' },
      take: 10,
    });

    return instances.map((instance) => ({
      instance: {
        id: instance.id,
        date: instance.date,
        distance: instance.distance,
        surface: instance.surface,
        going: instance.going,
        prize: instance.prize,
        runnersCount: instance.runnersCount,
        racecourse: instance.meeting.racecourse,
      },
      winner: instance.results[0] || null,
    }));
  },
};
