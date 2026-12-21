const { Router } = require('express');
const review = Router();

const {
  createReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
  searchReview,
} = require('../controllers/review.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createReviewValidationSchema,
  updateReviewValidationSchema,
} = require('../validation/reviewValidation.js');

/**
 * @swagger
 * /reviews/createReview:
 *   post:
 *     summary: Yangi Review yaratish
 *     tags: [Reviews]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - product_id
 *               - rating
 *             properties:
 *               user_id:
 *                 type: string
 *                 example: 64f000000000000000000001
 *               product_id:
 *                 type: string
 *                 example: 64f000000000000000000002
 *               rating:
 *                 type: number
 *                 example: 5
 *               comment:
 *                 type: string
 *                 example: Yaxshi mahsulot
 *     responses:
 *       201:
 *         description: Review yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
review.post('/createReview', validationSchema(createReviewValidationSchema), createReview);

/**
 * @swagger
 * /reviews/getReviews:
 *   get:
 *     summary: Barcha Review larni olish
 *     tags: [Reviews]
 *     responses:
 *       200:
 *         description: Barcha Review ro'yxati
 *       500:
 *         description: Server xatosi
 */
review.get('/getReviews', getReviews);

/**
 * @swagger
 * /reviews/getReview/{id}:
 *   get:
 *     summary: Review ni ID bo'yicha olish
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Review IDsi
 *     responses:
 *       200:
 *         description: Review topildi
 *       404:
 *         description: Review topilmadi
 *       500:
 *         description: Server xatosi
 */
review.get('/getReview/:id', getReviewById);

/**
 * @swagger
 * /reviews/updateReview/{id}:
 *   put:
 *     summary: Review ni yangilash
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan Review IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               user_id:
 *                 type: string
 *                 example: 64f000000000000000000001
 *               product_id:
 *                 type: string
 *                 example: 64f000000000000000000002
 *               rating:
 *                 type: number
 *                 example: 5
 *               comment:
 *                 type: string
 *                 example: Yaxshi mahsulot
 *     responses:
 *       200:
 *         description: Review muvaffaqiyatli yangilandi
 *       404:
 *         description: Review topilmadi
 *       500:
 *         description: Server xatosi
 */
review.put('/updateReview/:id', validationSchema(updateReviewValidationSchema), updateReview);

/**
 * @swagger
 * /reviews/deleteReview/{id}:
 *   delete:
 *     summary: Review ni o'chirish
 *     tags: [Reviews]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan Review IDsi
 *     responses:
 *       200:
 *         description: Review muvaffaqiyatli o'chirildi
 *       404:
 *         description: Review topilmadi
 *       500:
 *         description: Server xatosi
 */
review.delete('/deleteReview/:id', deleteReview);

/**
 * @swagger
 * /reviews/searchReview:
 *   get:
 *     summary: Review qidirish
 *     tags: [Reviews]
 *     parameters:
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Qidiruv so'zi
 *     responses:
 *       200:
 *         description: Qidiruv natijalari
 *       400:
 *         description: Noto'g'ri so'rov
 *       500:
 *         description: Server xatosi
 */
review.get('/searchReview', searchReview);

module.exports = { review };
