import type { Request, Response } from 'express';

import * as recipesService from '../services/recipesServices.js';
import type { RecipesQuery } from '../validators/recipesValidator.js';
import HttpError from '../helpers/HttpError.js';

export const getRecipes = async (req: Request, res: Response) => {
  const query: RecipesQuery = res.locals.query;
  const result = await recipesService.listRecipes(query);

  res.json(result);
};

export const getRecipeById = async (req: Request, res: Response) => {
  const id = req.params.id as string;
  const result = await recipesService.findRecipeById(id);
  if (!result) {
    throw new HttpError(404, 'Recipe not found');
  }

  res.json(result);
};

export const getPopularRecipes = async (req: Request, res: Response) => {
  const result = await recipesService.listPopularRecipes();
  res.json(result);
};
