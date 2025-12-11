import { prisma } from '../../config/database.js';

export const searchService = {
  async globalSearch(query: string) {
    const [horses, races] = await Promise.all([
      prisma.horse.findMany({
        where: {
          name: {
            contains: query,
            mode: 'insensitive',
          },
        },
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
        take: 10,
      }),
      prisma.raceDefinition.findMany({
        where: {
          name: {
            contains: query,
            mode: 'insensitive',
          },
        },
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
        take: 10,
      }),
    ]);

    return {
      horses: horses.map((h) => ({
        id: h.id,
        name: h.name,
        sex: h.sex,
        birthYear: h.birthYear,
        country: h.country,
        trainer: h.trainer?.name,
      })),
      races,
    };
  },
};
