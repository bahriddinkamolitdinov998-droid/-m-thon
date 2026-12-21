const { Router } = require('express');
const brand = Router();

const {
  createBrand,
  getBrands,
  getBrandById,
  updateBrand,
  deleteBrand,
  searchBrand,
} = require('../controllers/brand.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createBrandValidationSchema,
  updateBrandValidationSchema,
} = require('../validation/brandValidation.js');

/**
 * @swagger
 * /brands/createBrand:
 *   post:
 *     summary: Yangi Brand yaratish
 *     tags: [Brands]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *                 example: Samsung
 *               country:
 *                 type: string
 *                 example: South Korea
 *               website:
 *                 type: string
 *                 example: https://samsung.com
 *     responses:
 *       201:
 *         description: Brand yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
brand.post('/createBrand', validationSchema(createBrandValidationSchema), createBrand);

/**
 * @swagger
 * /brands/getBrands:
 *   get:
 *     summary: Barcha Brand larni olish
 *     tags: [Brands]
 *     responses:
 *       200:
 *         description: Barcha Brand ro'yxati
 *       500:
 *         description: Server xatosi
 */
brand.get('/getBrands', getBrands);

/**
 * @swagger
 * /brands/getBrand/{id}:
 *   get:
 *     summary: Brand ni ID bo'yicha olish
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Brand IDsi
 *     responses:
 *       200:
 *         description: Brand topildi
 *       404:
 *         description: Brand topilmadi
 *       500:
 *         description: Server xatosi
 */
brand.get('/getBrand/:id', getBrandById);

/**
 * @swagger
 * /brands/updateBrand/{id}:
 *   put:
 *     summary: Brand ni yangilash
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan Brand IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Samsung
 *               country:
 *                 type: string
 *                 example: South Korea
 *               website:
 *                 type: string
 *                 example: https://samsung.com
 *     responses:
 *       200:
 *         description: Brand muvaffaqiyatli yangilandi
 *       404:
 *         description: Brand topilmadi
 *       500:
 *         description: Server xatosi
 */
brand.put('/updateBrand/:id', validationSchema(updateBrandValidationSchema), updateBrand);

/**
 * @swagger
 * /brands/deleteBrand/{id}:
 *   delete:
 *     summary: Brand ni o'chirish
 *     tags: [Brands]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan Brand IDsi
 *     responses:
 *       200:
 *         description: Brand muvaffaqiyatli o'chirildi
 *       404:
 *         description: Brand topilmadi
 *       500:
 *         description: Server xatosi
 */
brand.delete('/deleteBrand/:id', deleteBrand);

/**
 * @swagger
 * /brands/searchBrand:
 *   get:
 *     summary: Brand qidirish
 *     tags: [Brands]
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
brand.get('/searchBrand', searchBrand);

module.exports = { brand };
