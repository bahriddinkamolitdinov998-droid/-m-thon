const { Router } = require('express');
const order = Router();

const {
  createOrder,
  getOrders,
  getOrderById,
  updateOrder,
  deleteOrder,
  searchOrder,
} = require('../controllers/order.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createOrderValidationSchema,
  updateOrderValidationSchema,
} = require('../validation/orderValidation.js');

/**
 * @swagger
 * /orders/createOrder:
 *   post:
 *     summary: Yangi Order yaratish
 *     tags: [Orders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - address_id
 *               - status
 *               - total_amount
 *             properties:
 *               user_id:
 *                 type: string
 *                 example: 64f000000000000000000001
 *               address_id:
 *                 type: string
 *                 example: 64f000000000000000000002
 *               coupon_id:
 *                 type: string
 *               status:
 *                 type: string
 *                 example: pending
 *               total_amount:
 *                 type: number
 *                 example: 199.99
 *               delivered_at:
 *                 type: string
 *     responses:
 *       201:
 *         description: Order yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
order.post('/createOrder', validationSchema(createOrderValidationSchema), createOrder);

/**
 * @swagger
 * /orders/getOrders:
 *   get:
 *     summary: Barcha Order larni olish
 *     tags: [Orders]
 *     responses:
 *       200:
 *         description: Barcha Order ro'yxati
 *       500:
 *         description: Server xatosi
 */
order.get('/getOrders', getOrders);

/**
 * @swagger
 * /orders/getOrder/{id}:
 *   get:
 *     summary: Order ni ID bo'yicha olish
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Order IDsi
 *     responses:
 *       200:
 *         description: Order topildi
 *       404:
 *         description: Order topilmadi
 *       500:
 *         description: Server xatosi
 */
order.get('/getOrder/:id', getOrderById);

/**
 * @swagger
 * /orders/updateOrder/{id}:
 *   put:
 *     summary: Order ni yangilash
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan Order IDsi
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
 *               address_id:
 *                 type: string
 *                 example: 64f000000000000000000002
 *               coupon_id:
 *                 type: string
 *               status:
 *                 type: string
 *                 example: pending
 *               total_amount:
 *                 type: number
 *                 example: 199.99
 *               delivered_at:
 *                 type: string
 *     responses:
 *       200:
 *         description: Order muvaffaqiyatli yangilandi
 *       404:
 *         description: Order topilmadi
 *       500:
 *         description: Server xatosi
 */
order.put('/updateOrder/:id', validationSchema(updateOrderValidationSchema), updateOrder);

/**
 * @swagger
 * /orders/deleteOrder/{id}:
 *   delete:
 *     summary: Order ni o'chirish
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan Order IDsi
 *     responses:
 *       200:
 *         description: Order muvaffaqiyatli o'chirildi
 *       404:
 *         description: Order topilmadi
 *       500:
 *         description: Server xatosi
 */
order.delete('/deleteOrder/:id', deleteOrder);

/**
 * @swagger
 * /orders/searchOrder:
 *   get:
 *     summary: Order qidirish
 *     tags: [Orders]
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
order.get('/searchOrder', searchOrder);

module.exports = { order };
