const { Router } = require('express');
const orderItem = Router();

const {
  createOrderItem,
  getOrderItems,
  getOrderItemById,
  updateOrderItem,
  deleteOrderItem,
} = require('../controllers/orderItem.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createOrderItemValidationSchema,
  updateOrderItemValidationSchema,
} = require('../validation/orderItemValidation.js');

/**
 * @swagger
 * /order-items/createOrderItem:
 *   post:
 *     summary: Yangi OrderItem yaratish
 *     tags: [OrderItems]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - order_id
 *               - product_id
 *               - quantity
 *               - unit_price
 *             properties:
 *               order_id:
 *                 type: string
 *                 example: 64f000000000000000000001
 *               product_id:
 *                 type: string
 *                 example: 64f000000000000000000002
 *               quantity:
 *                 type: number
 *                 example: 2
 *               unit_price:
 *                 type: number
 *                 example: 99.99
 *     responses:
 *       201:
 *         description: OrderItem yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
orderItem.post('/createOrderItem', validationSchema(createOrderItemValidationSchema), createOrderItem);

/**
 * @swagger
 * /order-items/getOrderItems:
 *   get:
 *     summary: Barcha OrderItem larni olish
 *     tags: [OrderItems]
 *     responses:
 *       200:
 *         description: Barcha OrderItem ro'yxati
 *       500:
 *         description: Server xatosi
 */
orderItem.get('/getOrderItems', getOrderItems);

/**
 * @swagger
 * /order-items/getOrderItem/{id}:
 *   get:
 *     summary: OrderItem ni ID bo'yicha olish
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: OrderItem IDsi
 *     responses:
 *       200:
 *         description: OrderItem topildi
 *       404:
 *         description: OrderItem topilmadi
 *       500:
 *         description: Server xatosi
 */
orderItem.get('/getOrderItem/:id', getOrderItemById);

/**
 * @swagger
 * /order-items/updateOrderItem/{id}:
 *   put:
 *     summary: OrderItem ni yangilash
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan OrderItem IDsi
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
 *               product_id:
 *                 type: string
 *                 example: 64f000000000000000000002
 *               quantity:
 *                 type: number
 *                 example: 2
 *               unit_price:
 *                 type: number
 *                 example: 99.99
 *     responses:
 *       200:
 *         description: OrderItem muvaffaqiyatli yangilandi
 *       404:
 *         description: OrderItem topilmadi
 *       500:
 *         description: Server xatosi
 */
orderItem.put('/updateOrderItem/:id', validationSchema(updateOrderItemValidationSchema), updateOrderItem);

/**
 * @swagger
 * /order-items/deleteOrderItem/{id}:
 *   delete:
 *     summary: OrderItem ni o'chirish
 *     tags: [OrderItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan OrderItem IDsi
 *     responses:
 *       200:
 *         description: OrderItem muvaffaqiyatli o'chirildi
 *       404:
 *         description: OrderItem topilmadi
 *       500:
 *         description: Server xatosi
 */
orderItem.delete('/deleteOrderItem/:id', deleteOrderItem);

module.exports = { orderItem };
