import Joi from 'joi';
import { paginationKeys, type PaginationQuery } from '../helpers/pagination.js';

export interface RecipesQuery extends PaginationQuery {
  category?: string;
  ingredient?: string;
  area?: string;
  owner?: string;
}

const queryIdFilter = Joi.string().trim().empty('');

export const recipesQuerySchema = Joi.object<RecipesQuery, true>({
  ...paginationKeys,
  category: queryIdFilter,
  ingredient: queryIdFilter,
  area: queryIdFilter,
  owner: queryIdFilter,
});
