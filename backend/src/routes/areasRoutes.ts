import { Router } from 'express';

import { getAreas } from '../controllers/areasControllers.js';
import ctrlWrapper from '../helpers/ctrlWrapper.js';

const areasRouter = Router();

/**
 * @openapi
 * /areas:
 *   get:
 *     summary: Get all areas
 *     tags: [Areas]
 *     responses:
 *       200:
 *         description: List of areas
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
areasRouter.get('/', ctrlWrapper(getAreas));

export default areasRouter;
