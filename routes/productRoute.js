const { Router } = require('express');
const product = Router();

const {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  searchProduct,
} = require('../controllers/product.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createProductValidationSchema,
  updateProductValidationSchema,
} = require('../validation/productValidation.js');

/**
 * @swagger
 * /products/createProduct:
 *   post:
 *     summary: Yangi Product yaratish
 *     tags: [Products]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - category_id
 *               - name
 *               - price
 *             properties:
 *               category_id:
 *                 type: string
 *                 example: 64f000000000000000000001
 *               brand_id:
 *                 type: string
 *                 example: 64f000000000000000000002
 *               name:
 *                 type: string
 *                 example: Galaxy S24
 *               description:
 *                 type: string
 *                 example: Yangi smartfon
 *               price:
 *                 type: number
 *                 example: 999.99
 *               discount_percent:
 *                 type: number
 *                 example: 10
 *               is_active:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: Product yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
product.post('/createProduct', validationSchema(createProductValidationSchema), createProduct);

/**
 * @swagger
 * /products/getProducts:
 *   get:
 *     summary: Barcha Product larni olish
 *     tags: [Products]
 *     responses:
 *       200:
 *         description: Barcha Product ro'yxati
 *       500:
 *         description: Server xatosi
 */
product.get('/getProducts', getProducts);

/**
 * @swagger
 * /products/getProduct/{id}:
 *   get:
 *     summary: Product ni ID bo'yicha olish
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Product IDsi
 *     responses:
 *       200:
 *         description: Product topildi
 *       404:
 *         description: Product topilmadi
 *       500:
 *         description: Server xatosi
 */
product.get('/getProduct/:id', getProductById);

/**
 * @swagger
 * /products/updateProduct/{id}:
 *   put:
 *     summary: Product ni yangilash
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan Product IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               category_id:
 *                 type: string
 *                 example: 64f000000000000000000001
 *               brand_id:
 *                 type: string
 *                 example: 64f000000000000000000002
 *               name:
 *                 type: string
 *                 example: Galaxy S24
 *               description:
 *                 type: string
 *                 example: Yangi smartfon
 *               price:
 *                 type: number
 *                 example: 999.99
 *               discount_percent:
 *                 type: number
 *                 example: 10
 *               is_active:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: Product muvaffaqiyatli yangilandi
 *       404:
 *         description: Product topilmadi
 *       500:
 *         description: Server xatosi
 */
product.put('/updateProduct/:id', validationSchema(updateProductValidationSchema), updateProduct);

/**
 * @swagger
 * /products/deleteProduct/{id}:
 *   delete:
 *     summary: Product ni o'chirish
 *     tags: [Products]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan Product IDsi
 *     responses:
 *       200:
 *         description: Product muvaffaqiyatli o'chirildi
 *       404:
 *         description: Product topilmadi
 *       500:
 *         description: Server xatosi
 */
product.delete('/deleteProduct/:id', deleteProduct);

/**
 * @swagger
 * /products/searchProduct:
 *   get:
 *     summary: Product qidirish
 *     tags: [Products]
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
product.get('/searchProduct', searchProduct);

module.exports = { product };
