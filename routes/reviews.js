/**
 * @swagger
 * tags:
 *   name: Reviews
 *   description: Customer reviews/feedback management
 */
const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/reviewsController');
const validateBody = require('../middlewares/validateBody');
const { createReviewSchema } = require('../schemas/reviewSchemas');

/**
 * @swagger
 * /api/reviews:
 *   get:
 *     summary: Get all reviews (with pagination)
 *     tags: [Reviews]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, default: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, default: 15 }
 *     responses:
 *       200:
 *         description: List of reviews with pagination info
 */
router.get('/', ctrl.getAll);

/**
 * @swagger
 * /api/reviews:
 *   post:
 *     summary: Submit a new review
 *     tags: [Reviews]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [author, text]
 *             properties:
 *               author: { type: string, example: "Emma T." }
 *               text: { type: string, example: "Flora made my anniversary unforgettable!" }
 *     responses:
 *       201:
 *         description: Review created successfully
 *       400:
 *         description: Validation error
 */
router.post('/', validateBody(createReviewSchema), ctrl.create);

module.exports = router;
