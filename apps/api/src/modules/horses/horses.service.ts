import { prisma } from '../../config/database.js';
import type { SearchHorsesQuery, HorseResultsQuery } from './horses.schema.js';

export const horsesService = {
  async search(query: SearchHorsesQuery) {
    const { q, page, limit } = query;
    const skip = (page - 1) * limit;

    const where = q
      ? {
          name: {
            contains: q,
            mode: 'insensitive' as const,
          },
        }
      : {};

    const [horses, total] = await Promise.all([
      prisma.horse.findMany({
        where,
        select: {
          id: true,
          name: true,
          sex: true,
          birthYear: true,
          country: true,
          trainer: {
            select: {
              name: true,
            },
          },
        },
        orderBy: { name: 'asc' },
        skip,
        take: limit,
      }),
      prisma.horse.count({ where }),
    ]);

    return {
      data: horses.map((h) => ({
        id: h.id,
        name: h.name,
        sex: h.sex,
        birthYear: h.birthYear,
        country: h.country,
        trainer: h.trainer?.name,
      })),
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },

  async getById(id: string) {
    const horse = await prisma.horse.findUnique({
      where: { id },
      include: {
        sire: {
          select: { id: true, name: true },
        },
        dam: {
          select: { id: true, name: true },
        },
        damSire: {
          select: { id: true, name: true },
        },
        trainer: {
          select: { id: true, name: true },
        },
        owner: {
          select: { id: true, name: true },
        },
        breeder: {
          select: { id: true, name: true },
        },
      },
    });

    return horse;
  },

  async getResults(id: string, query: HorseResultsQuery) {
    const { year, surface, grade, page, limit } = query;
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = { horseId: id };

    if (year || surface || grade) {
      where.raceInstance = {};
      if (year) {
        (where.raceInstance as Record<string, unknown>).date = {
          gte: new Date(`${year}-01-01`),
          lt: new Date(`${year + 1}-01-01`),
        };
      }
      if (surface) {
        (where.raceInstance as Record<string, unknown>).surface = surface;
      }
      if (grade) {
        (where.raceInstance as Record<string, unknown>).raceDefinition = {
          grade,
        };
      }
    }

    const [results, total] = await Promise.all([
      prisma.result.findMany({
        where,
        include: {
          raceInstance: {
            include: {
              raceDefinition: {
                select: {
                  id: true,
                  name: true,
                  grade: true,
                },
              },
              meeting: {
                include: {
                  racecourse: {
                    select: {
                      name: true,
                    },
                  },
                },
              },
            },
          },
          jockey: {
            select: {
              id: true,
              name: true,
            },
          },
        },
        orderBy: {
          raceInstance: {
            date: 'desc',
          },
        },
        skip,
        take: limit,
      }),
      prisma.result.count({ where }),
    ]);

    return {
      data: results,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  },
};
