const { Router } = require('express');
const productTag = Router();

const {
  createProductTag,
  getProductTags,
  getProductTagById,
  updateProductTag,
  deleteProductTag,
} = require('../controllers/productTag.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createProductTagValidationSchema,
  updateProductTagValidationSchema,
} = require('../validation/productTagValidation.js');

/**
 * @swagger
 * /product-tags/createProductTag:
 *   post:
 *     summary: Yangi ProductTag yaratish
 *     tags: [ProductTags]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product_id
 *               - tag_id
 *             properties:
 *               product_id:
 *                 type: string
 *                 example: 64f000000000000000000001
 *               tag_id:
 *                 type: string
 *                 example: 64f000000000000000000002
 *     responses:
 *       201:
 *         description: ProductTag yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
productTag.post('/createProductTag', validationSchema(createProductTagValidationSchema), createProductTag);

/**
 * @swagger
 * /product-tags/getProductTags:
 *   get:
 *     summary: Barcha ProductTag larni olish
 *     tags: [ProductTags]
 *     responses:
 *       200:
 *         description: Barcha ProductTag ro'yxati
 *       500:
 *         description: Server xatosi
 */
productTag.get('/getProductTags', getProductTags);

/**
 * @swagger
 * /product-tags/getProductTag/{id}:
 *   get:
 *     summary: ProductTag ni ID bo'yicha olish
 *     tags: [ProductTags]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: ProductTag IDsi
 *     responses:
 *       200:
 *         description: ProductTag topildi
 *       404:
 *         description: ProductTag topilmadi
 *       500:
 *         description: Server xatosi
 */
productTag.get('/getProductTag/:id', getProductTagById);

/**
 * @swagger
 * /product-tags/updateProductTag/{id}:
 *   put:
 *     summary: ProductTag ni yangilash
 *     tags: [ProductTags]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan ProductTag IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               product_id:
 *                 type: string
 *                 example: 64f000000000000000000001
 *               tag_id:
 *                 type: string
 *                 example: 64f000000000000000000002
 *     responses:
 *       200:
 *         description: ProductTag muvaffaqiyatli yangilandi
 *       404:
 *         description: ProductTag topilmadi
 *       500:
 *         description: Server xatosi
 */
productTag.put('/updateProductTag/:id', validationSchema(updateProductTagValidationSchema), updateProductTag);

/**
 * @swagger
 * /product-tags/deleteProductTag/{id}:
 *   delete:
 *     summary: ProductTag ni o'chirish
 *     tags: [ProductTags]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan ProductTag IDsi
 *     responses:
 *       200:
 *         description: ProductTag muvaffaqiyatli o'chirildi
 *       404:
 *         description: ProductTag topilmadi
 *       500:
 *         description: Server xatosi
 */
productTag.delete('/deleteProductTag/:id', deleteProductTag);

module.exports = { productTag };
