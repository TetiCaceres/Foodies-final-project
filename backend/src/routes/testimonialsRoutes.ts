import { Router } from 'express';

import { getTestimonials } from '../controllers/testimonialsControllers.js';
import ctrlWrapper from '../helpers/ctrlWrapper.js';

const testimonialsRouter = Router();

/**
 * @openapi
 * /testimonials:
 *   get:
 *     summary: Get all testimonials
 *     tags: [Testimonials]
 *     responses:
 *       200:
 *         description: List of testimonials with author
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                   testimonial:
 *                     type: string
 *                   owner:
 *                     type: object
 *                     properties:
 *                       id:
 *                         type: string
 *                       name:
 *                         type: string
 *                       avatar:
 *                         type: string
 *                         nullable: true
 */
testimonialsRouter.get('/', ctrlWrapper(getTestimonials));

export default testimonialsRouter;
