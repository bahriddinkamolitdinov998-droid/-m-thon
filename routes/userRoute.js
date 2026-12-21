const { Router } = require('express');
const users = Router();

const {
  createUser,
  postLogin,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
  searchUsers,
} = require('../controllers/user.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createUserValidationSchema,
  updateUserValidationSchema,
} = require('../validation/userValidation.js');

/**
 * @swagger
 * /users/createUser:
 *   post:
 *     summary: Yangi User yaratish
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - first_name
 *               - last_name
 *               - email
 *               - password_hash
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: Ali
 *               last_name:
 *                 type: string
 *                 example: Valiyev
 *               email:
 *                 type: string
 *                 example: ali@example.com
 *               phone_number:
 *                 type: string
 *                 example: "+998901234567"
 *               password_hash:
 *                 type: string
 *                 example: Password123!
 *               birth_date:
 *                 type: string
 *                 example: 2000-01-15
 *               is_active:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       201:
 *         description: User yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
users.post('/createUser', validationSchema(createUserValidationSchema), createUser);

/**
 * @swagger
 * /users/login:
 *   post:
 *     summary: Foydalanuvchini tizimga kirishi
 *     tags: [Users]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *                 example: ali@example.com
 *               password_hash:
 *                 type: string
 *                 example: Password123!
 *     responses:
 *       200:
 *         description: Token qaytarildi
 *       401:
 *         description: Noto'g'ri ma'lumotlar
 *       500:
 *         description: Server xatosi
 */
users.post('/login', postLogin);

/**
 * @swagger
 * /users/getUsers:
 *   get:
 *     summary: Barcha User larni olish
 *     tags: [Users]
 *     responses:
 *       200:
 *         description: Barcha User ro'yxati
 *       500:
 *         description: Server xatosi
 */
users.get('/getUsers', getUsers);

/**
 * @swagger
 * /users/getUser/{id}:
 *   get:
 *     summary: User ni ID bo'yicha olish
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: User IDsi
 *     responses:
 *       200:
 *         description: User topildi
 *       404:
 *         description: User topilmadi
 *       500:
 *         description: Server xatosi
 */
users.get('/getUser/:id', getUserById);

/**
 * @swagger
 * /users/updateUser/{id}:
 *   put:
 *     summary: User ni yangilash
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan User IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: Ali
 *               last_name:
 *                 type: string
 *                 example: Valiyev
 *               email:
 *                 type: string
 *                 example: ali@example.com
 *               phone_number:
 *                 type: string
 *                 example: "+998901234567"
 *               password_hash:
 *                 type: string
 *                 example: Password123!
 *               birth_date:
 *                 type: string
 *                 example: 2000-01-15
 *               is_active:
 *                 type: boolean
 *                 example: true
 *     responses:
 *       200:
 *         description: User muvaffaqiyatli yangilandi
 *       404:
 *         description: User topilmadi
 *       500:
 *         description: Server xatosi
 */
users.put('/updateUser/:id', validationSchema(updateUserValidationSchema), updateUser);

/**
 * @swagger
 * /users/deleteUser/{id}:
 *   delete:
 *     summary: User ni o'chirish
 *     tags: [Users]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan User IDsi
 *     responses:
 *       200:
 *         description: User muvaffaqiyatli o'chirildi
 *       404:
 *         description: User topilmadi
 *       500:
 *         description: Server xatosi
 */
users.delete('/deleteUser/:id', deleteUser);

/**
 * @swagger
 * /users/searchUser:
 *   get:
 *     summary: User qidirish
 *     tags: [Users]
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
users.get('/searchUser', searchUsers);

module.exports = { users };
