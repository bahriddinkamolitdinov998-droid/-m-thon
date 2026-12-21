const { Router } = require('express');
const coupon = Router();

const {
  createCoupon,
  getCoupons,
  getCouponById,
  updateCoupon,
  deleteCoupon,
  searchCoupon,
} = require('../controllers/coupon.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createCouponValidationSchema,
  updateCouponValidationSchema,
} = require('../validation/couponValidation.js');

/**
 * @swagger
 * /coupons/createCoupon:
 *   post:
 *     summary: Yangi Coupon yaratish
 *     tags: [Coupons]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - code
 *               - discount_percent
 *               - valid_from
 *               - valid_to
 *             properties:
 *               code:
 *                 type: string
 *                 example: SALE20
 *               discount_percent:
 *                 type: number
 *                 example: 20
 *               valid_from:
 *                 type: string
 *                 example: 2026-01-01
 *               valid_to:
 *                 type: string
 *                 example: 2026-12-31
 *               usage_limit:
 *                 type: number
 *                 example: 100
 *               is_active:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Coupon yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
coupon.post('/createCoupon', validationSchema(createCouponValidationSchema), createCoupon);

/**
 * @swagger
 * /coupons/getCoupons:
 *   get:
 *     summary: Barcha Coupon larni olish
 *     tags: [Coupons]
 *     responses:
 *       200:
 *         description: Barcha Coupon ro'yxati
 *       500:
 *         description: Server xatosi
 */
coupon.get('/getCoupons', getCoupons);

/**
 * @swagger
 * /coupons/getCoupon/{id}:
 *   get:
 *     summary: Coupon ni ID bo'yicha olish
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Coupon IDsi
 *     responses:
 *       200:
 *         description: Coupon topildi
 *       404:
 *         description: Coupon topilmadi
 *       500:
 *         description: Server xatosi
 */
coupon.get('/getCoupon/:id', getCouponById);

/**
 * @swagger
 * /coupons/updateCoupon/{id}:
 *   put:
 *     summary: Coupon ni yangilash
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan Coupon IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               code:
 *                 type: string
 *                 example: SALE20
 *               discount_percent:
 *                 type: number
 *                 example: 20
 *               valid_from:
 *                 type: string
 *                 example: 2026-01-01
 *               valid_to:
 *                 type: string
 *                 example: 2026-12-31
 *               usage_limit:
 *                 type: number
 *                 example: 100
 *               is_active:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Coupon muvaffaqiyatli yangilandi
 *       404:
 *         description: Coupon topilmadi
 *       500:
 *         description: Server xatosi
 */
coupon.put('/updateCoupon/:id', validationSchema(updateCouponValidationSchema), updateCoupon);

/**
 * @swagger
 * /coupons/deleteCoupon/{id}:
 *   delete:
 *     summary: Coupon ni o'chirish
 *     tags: [Coupons]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan Coupon IDsi
 *     responses:
 *       200:
 *         description: Coupon muvaffaqiyatli o'chirildi
 *       404:
 *         description: Coupon topilmadi
 *       500:
 *         description: Server xatosi
 */
coupon.delete('/deleteCoupon/:id', deleteCoupon);

/**
 * @swagger
 * /coupons/searchCoupon:
 *   get:
 *     summary: Coupon qidirish
 *     tags: [Coupons]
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
coupon.get('/searchCoupon', searchCoupon);

module.exports = { coupon };
