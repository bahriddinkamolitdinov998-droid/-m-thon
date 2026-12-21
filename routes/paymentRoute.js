const { Router } = require('express');
const payment = Router();

const {
  createPayment,
  getPayments,
  getPaymentById,
  updatePayment,
  deletePayment,
  searchPayment,
} = require('../controllers/payment.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createPaymentValidationSchema,
  updatePaymentValidationSchema,
} = require('../validation/paymentValidation.js');

/**
 * @swagger
 * /payments/createPayment:
 *   post:
 *     summary: Yangi Payment yaratish
 *     tags: [Payments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *               - amount
 *               - method
 *               - status
 *             properties:
 *               order_id:
 *                 type: string
 *                 example: 64f000000000000000000001
 *               amount:
 *                 type: number
 *                 example: 199.99
 *               method:
 *                 type: string
 *                 example: card
 *               status:
 *                 type: string
 *                 example: paid
 *               transaction_code:
 *                 type: string
 *                 example: TXN123456
 *               paid_at:
 *                 type: string
 *                 example: 2026-01-10
 *     responses:
 *       201:
 *         description: Payment yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
payment.post('/createPayment', validationSchema(createPaymentValidationSchema), createPayment);

/**
 * @swagger
 * /payments/getPayments:
 *   get:
 *     summary: Barcha Payment larni olish
 *     tags: [Payments]
 *     responses:
 *       200:
 *         description: Barcha Payment ro'yxati
 *       500:
 *         description: Server xatosi
 */
payment.get('/getPayments', getPayments);

/**
 * @swagger
 * /payments/getPayment/{id}:
 *   get:
 *     summary: Payment ni ID bo'yicha olish
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Payment IDsi
 *     responses:
 *       200:
 *         description: Payment topildi
 *       404:
 *         description: Payment topilmadi
 *       500:
 *         description: Server xatosi
 */
payment.get('/getPayment/:id', getPaymentById);

/**
 * @swagger
 * /payments/updatePayment/{id}:
 *   put:
 *     summary: Payment ni yangilash
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan Payment IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               order_id:
 *                 type: string
 *                 example: 64f000000000000000000001
 *               amount:
 *                 type: number
 *                 example: 199.99
 *               method:
 *                 type: string
 *                 example: card
 *               status:
 *                 type: string
 *                 example: paid
 *               transaction_code:
 *                 type: string
 *                 example: TXN123456
 *               paid_at:
 *                 type: string
 *                 example: 2026-01-10
 *     responses:
 *       200:
 *         description: Payment muvaffaqiyatli yangilandi
 *       404:
 *         description: Payment topilmadi
 *       500:
 *         description: Server xatosi
 */
payment.put('/updatePayment/:id', validationSchema(updatePaymentValidationSchema), updatePayment);

/**
 * @swagger
 * /payments/deletePayment/{id}:
 *   delete:
 *     summary: Payment ni o'chirish
 *     tags: [Payments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan Payment IDsi
 *     responses:
 *       200:
 *         description: Payment muvaffaqiyatli o'chirildi
 *       404:
 *         description: Payment topilmadi
 *       500:
 *         description: Server xatosi
 */
payment.delete('/deletePayment/:id', deletePayment);

/**
 * @swagger
 * /payments/searchPayment:
 *   get:
 *     summary: Payment qidirish
 *     tags: [Payments]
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
payment.get('/searchPayment', searchPayment);

module.exports = { payment };
