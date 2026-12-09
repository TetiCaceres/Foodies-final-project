import prisma from '../config/prisma.js';

export const getCategories = async () => {
  return prisma.category.findMany({
    select: {
      id: true,
      name: true,
    },
    orderBy: {
      name: 'asc',
    },
  });
};
