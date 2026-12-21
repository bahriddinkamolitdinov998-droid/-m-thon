const { Router } = require('express');
const tag = Router();

const {
  createTag,
  getTags,
  getTagById,
  updateTag,
  deleteTag,
  searchTag,
} = require('../controllers/tag.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createTagValidationSchema,
  updateTagValidationSchema,
} = require('../validation/tagValidation.js');

/**
 * @swagger
 * /tags/createTag:
 *   post:
 *     summary: Yangi Tag yaratish
 *     tags: [Tags]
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
 *                 example: yangi
 *     responses:
 *       201:
 *         description: Tag yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
tag.post('/createTag', validationSchema(createTagValidationSchema), createTag);

/**
 * @swagger
 * /tags/getTags:
 *   get:
 *     summary: Barcha Tag larni olish
 *     tags: [Tags]
 *     responses:
 *       200:
 *         description: Barcha Tag ro'yxati
 *       500:
 *         description: Server xatosi
 */
tag.get('/getTags', getTags);

/**
 * @swagger
 * /tags/getTag/{id}:
 *   get:
 *     summary: Tag ni ID bo'yicha olish
 *     tags: [Tags]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Tag IDsi
 *     responses:
 *       200:
 *         description: Tag topildi
 *       404:
 *         description: Tag topilmadi
 *       500:
 *         description: Server xatosi
 */
tag.get('/getTag/:id', getTagById);

/**
 * @swagger
 * /tags/updateTag/{id}:
 *   put:
 *     summary: Tag ni yangilash
 *     tags: [Tags]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan Tag IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: yangi
 *     responses:
 *       200:
 *         description: Tag muvaffaqiyatli yangilandi
 *       404:
 *         description: Tag topilmadi
 *       500:
 *         description: Server xatosi
 */
tag.put('/updateTag/:id', validationSchema(updateTagValidationSchema), updateTag);

/**
 * @swagger
 * /tags/deleteTag/{id}:
 *   delete:
 *     summary: Tag ni o'chirish
 *     tags: [Tags]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan Tag IDsi
 *     responses:
 *       200:
 *         description: Tag muvaffaqiyatli o'chirildi
 *       404:
 *         description: Tag topilmadi
 *       500:
 *         description: Server xatosi
 */
tag.delete('/deleteTag/:id', deleteTag);

/**
 * @swagger
 * /tags/searchTag:
 *   get:
 *     summary: Tag qidirish
 *     tags: [Tags]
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
tag.get('/searchTag', searchTag);

module.exports = { tag };
