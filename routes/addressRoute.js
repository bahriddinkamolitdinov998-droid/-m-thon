const { Router } = require('express');
const address = Router();

const {
  createAddress,
  getAddresss,
  getAddressById,
  updateAddress,
  deleteAddress,
  searchAddress,
} = require('../controllers/address.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createAddressValidationSchema,
  updateAddressValidationSchema,
} = require('../validation/addressValidation.js');

/**
 * @swagger
 * /addresses/createAddress:
 *   post:
 *     summary: Yangi Address yaratish
 *     tags: [Addresses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - user_id
 *               - city
 *               - street
 *             properties:
 *               user_id:
 *                 type: string
 *                 example: 64f000000000000000000001
 *               city:
 *                 type: string
 *                 example: Toshkent
 *               district:
 *                 type: string
 *                 example: Chilonzor
 *               street:
 *                 type: string
 *                 example: Bunyodkor
 *               house_number:
 *                 type: string
 *                 example: "12"
 *               postal_code:
 *                 type: string
 *                 example: "100000"
 *               is_default:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       201:
 *         description: Address yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
address.post('/createAddress', validationSchema(createAddressValidationSchema), createAddress);

/**
 * @swagger
 * /addresses/getAddresss:
 *   get:
 *     summary: Barcha Address larni olish
 *     tags: [Addresses]
 *     responses:
 *       200:
 *         description: Barcha Address ro'yxati
 *       500:
 *         description: Server xatosi
 */
address.get('/getAddresss', getAddresss);

/**
 * @swagger
 * /addresses/getAddress/{id}:
 *   get:
 *     summary: Address ni ID bo'yicha olish
 *     tags: [Addresses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Address IDsi
 *     responses:
 *       200:
 *         description: Address topildi
 *       404:
 *         description: Address topilmadi
 *       500:
 *         description: Server xatosi
 */
address.get('/getAddress/:id', getAddressById);

/**
 * @swagger
 * /addresses/updateAddress/{id}:
 *   put:
 *     summary: Address ni yangilash
 *     tags: [Addresses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan Address IDsi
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
 *               city:
 *                 type: string
 *                 example: Toshkent
 *               district:
 *                 type: string
 *                 example: Chilonzor
 *               street:
 *                 type: string
 *                 example: Bunyodkor
 *               house_number:
 *                 type: string
 *                 example: "12"
 *               postal_code:
 *                 type: string
 *                 example: "100000"
 *               is_default:
 *                 type: boolean
 *                 example: false
 *     responses:
 *       200:
 *         description: Address muvaffaqiyatli yangilandi
 *       404:
 *         description: Address topilmadi
 *       500:
 *         description: Server xatosi
 */
address.put('/updateAddress/:id', validationSchema(updateAddressValidationSchema), updateAddress);

/**
 * @swagger
 * /addresses/deleteAddress/{id}:
 *   delete:
 *     summary: Address ni o'chirish
 *     tags: [Addresses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan Address IDsi
 *     responses:
 *       200:
 *         description: Address muvaffaqiyatli o'chirildi
 *       404:
 *         description: Address topilmadi
 *       500:
 *         description: Server xatosi
 */
address.delete('/deleteAddress/:id', deleteAddress);

/**
 * @swagger
 * /addresses/searchAddress:
 *   get:
 *     summary: Address qidirish
 *     tags: [Addresses]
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
address.get('/searchAddress', searchAddress);

module.exports = { address };
