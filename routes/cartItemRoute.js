const { Router } = require('express');
const cartItem = Router();

const {
  createCartItem,
  getCartItems,
  getCartItemById,
  updateCartItem,
  deleteCartItem,
} = require('../controllers/cartItem.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createCartItemValidationSchema,
  updateCartItemValidationSchema,
} = require('../validation/cartItemValidation.js');

/**
 * @swagger
 * /cart-items/createCartItem:
 *   post:
 *     summary: Yangi CartItem yaratish
 *     tags: [CartItems]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - product_id
 *               - quantity
 *             properties:
 *               user_id:
 *                 type: string
 *                 example: 64f000000000000000000001
 *               product_id:
 *                 type: string
 *                 example: 64f000000000000000000002
 *               quantity:
 *                 type: number
 *                 example: 1
 *     responses:
 *       201:
 *         description: CartItem yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
cartItem.post('/createCartItem', validationSchema(createCartItemValidationSchema), createCartItem);

/**
 * @swagger
 * /cart-items/getCartItems:
 *   get:
 *     summary: Barcha CartItem larni olish
 *     tags: [CartItems]
 *     responses:
 *       200:
 *         description: Barcha CartItem ro'yxati
 *       500:
 *         description: Server xatosi
 */
cartItem.get('/getCartItems', getCartItems);

/**
 * @swagger
 * /cart-items/getCartItem/{id}:
 *   get:
 *     summary: CartItem ni ID bo'yicha olish
 *     tags: [CartItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: CartItem IDsi
 *     responses:
 *       200:
 *         description: CartItem topildi
 *       404:
 *         description: CartItem topilmadi
 *       500:
 *         description: Server xatosi
 */
cartItem.get('/getCartItem/:id', getCartItemById);

/**
 * @swagger
 * /cart-items/updateCartItem/{id}:
 *   put:
 *     summary: CartItem ni yangilash
 *     tags: [CartItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan CartItem IDsi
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
 *               quantity:
 *                 type: number
 *                 example: 1
 *     responses:
 *       200:
 *         description: CartItem muvaffaqiyatli yangilandi
 *       404:
 *         description: CartItem topilmadi
 *       500:
 *         description: Server xatosi
 */
cartItem.put('/updateCartItem/:id', validationSchema(updateCartItemValidationSchema), updateCartItem);

/**
 * @swagger
 * /cart-items/deleteCartItem/{id}:
 *   delete:
 *     summary: CartItem ni o'chirish
 *     tags: [CartItems]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan CartItem IDsi
 *     responses:
 *       200:
 *         description: CartItem muvaffaqiyatli o'chirildi
 *       404:
 *         description: CartItem topilmadi
 *       500:
 *         description: Server xatosi
 */
cartItem.delete('/deleteCartItem/:id', deleteCartItem);

module.exports = { cartItem };
