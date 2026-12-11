import type { Prisma } from '../generated/prisma/client.js';
import prisma from '../config/prisma.js';
import type { RecipesQuery } from '../validators/recipesValidator.js';
import { getSkip, countPagination } from '../helpers/pagination.js';

const recipeCardSelect = {
  id: true,
  title: true,
  description: true,
  thumb: true,
  owner: { select: { id: true, name: true, avatar: true } },
} satisfies Prisma.RecipeSelect;

const recipeDetailsSelect = {
  ...recipeCardSelect,
  category: { select: { id: true, name: true } },
  area: { select: { id: true, name: true } },
  time: true,
  instructions: true,
  ingredients: {
    select: {
      measure: true,
      ingredient: { select: { id: true, name: true, img: true } },
    },
  },
} satisfies Prisma.RecipeSelect;

export const listRecipes = async (query: RecipesQuery) => {
  const { category, area, ingredient, owner, limit } = query;
  const where: Prisma.RecipeWhereInput = {
    categoryId: category,
    areaId: area,
    ownerId: owner,
    ingredients: ingredient ? { some: { ingredientId: ingredient } } : undefined,
  };

  const [total, data] = await Promise.all([
    prisma.recipe.count({ where }),
    prisma.recipe.findMany({
      where,
      select: recipeCardSelect,
      orderBy: [{ createdAt: 'desc' }, { id: 'asc' }],
      skip: getSkip(query),
      take: limit,
    }),
  ]);
  return { data, pagination: countPagination(total, query) };
};

export const findRecipeById = (id: string) =>
  prisma.recipe.findUnique({
    where: { id },
    select: recipeDetailsSelect,
  });
const POPULAR_LIMIT = 4;

export const listPopularRecipes = () =>
  prisma.recipe.findMany({
    select: recipeCardSelect,
    orderBy: [{ favoritedBy: { _count: 'desc' } }, { createdAt: 'desc' }, { id: 'asc' }],
    take: POPULAR_LIMIT,
  });
