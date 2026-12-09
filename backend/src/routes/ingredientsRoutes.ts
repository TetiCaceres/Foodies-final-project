import { Router } from 'express';

import { getIngredients } from '../controllers/ingredientsControllers.js';
import ctrlWrapper from '../helpers/ctrlWrapper.js';

const ingredientsRouter = Router();

/**
 * @openapi
 * /ingredients:
 *   get:
 *     summary: Get all ingredients
 *     tags: [Ingredients]
 *     responses:
 *       200:
 *         description: List of ingredients
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   name:
 *                     type: string
 *                   img:
 *                     type: string
 */
ingredientsRouter.get('/', ctrlWrapper(getIngredients));

export default ingredientsRouter;
