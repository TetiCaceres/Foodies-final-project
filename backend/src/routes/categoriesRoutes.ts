import { Router } from 'express';

import { getCategories } from '../controllers/categoriesControllers.js';
import ctrlWrapper from '../helpers/ctrlWrapper.js';

const categoriesRouter = Router();

/**
 * @openapi
 * /categories:
 *   get:
 *     summary: Get all categories
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: List of categories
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
 */
categoriesRouter.get('/', ctrlWrapper(getCategories));

export default categoriesRouter;
