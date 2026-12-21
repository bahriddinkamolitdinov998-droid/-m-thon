const { Router } = require('express');
const category = Router();

const {
  createCategory,
  getCategorys,
  getCategoryById,
  updateCategory,
  deleteCategory,
  searchCategory,
} = require('../controllers/category.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createCategoryValidationSchema,
  updateCategoryValidationSchema,
} = require('../validation/categoryValidation.js');

/**
 * @swagger
 * /categories/createCategory:
 *   post:
 *     summary: Yangi Category yaratish
 *     tags: [Categories]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - slug
 *             properties:
 *               parent_id:
 *                 type: string
 *               name:
 *                 type: string
 *                 example: Elektronika
 *               slug:
 *                 type: string
 *                 example: elektronika
 *     responses:
 *       201:
 *         description: Category yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
category.post('/createCategory', validationSchema(createCategoryValidationSchema), createCategory);

/**
 * @swagger
 * /categories/getCategorys:
 *   get:
 *     summary: Barcha Category larni olish
 *     tags: [Categories]
 *     responses:
 *       200:
 *         description: Barcha Category ro'yxati
 *       500:
 *         description: Server xatosi
 */
category.get('/getCategorys', getCategorys);

/**
 * @swagger
 * /categories/getCategory/{id}:
 *   get:
 *     summary: Category ni ID bo'yicha olish
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Category IDsi
 *     responses:
 *       200:
 *         description: Category topildi
 *       404:
 *         description: Category topilmadi
 *       500:
 *         description: Server xatosi
 */
category.get('/getCategory/:id', getCategoryById);

/**
 * @swagger
 * /categories/updateCategory/{id}:
 *   put:
 *     summary: Category ni yangilash
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan Category IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               parent_id:
 *                 type: string
 *               name:
 *                 type: string
 *                 example: Elektronika
 *               slug:
 *                 type: string
 *                 example: elektronika
 *     responses:
 *       200:
 *         description: Category muvaffaqiyatli yangilandi
 *       404:
 *         description: Category topilmadi
 *       500:
 *         description: Server xatosi
 */
category.put('/updateCategory/:id', validationSchema(updateCategoryValidationSchema), updateCategory);

/**
 * @swagger
 * /categories/deleteCategory/{id}:
 *   delete:
 *     summary: Category ni o'chirish
 *     tags: [Categories]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan Category IDsi
 *     responses:
 *       200:
 *         description: Category muvaffaqiyatli o'chirildi
 *       404:
 *         description: Category topilmadi
 *       500:
 *         description: Server xatosi
 */
category.delete('/deleteCategory/:id', deleteCategory);

/**
 * @swagger
 * /categories/searchCategory:
 *   get:
 *     summary: Category qidirish
 *     tags: [Categories]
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
category.get('/searchCategory', searchCategory);

module.exports = { category };
