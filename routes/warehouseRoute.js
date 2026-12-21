const { Router } = require('express');
const warehouse = Router();

const {
  createWarehouse,
  getWarehouses,
  getWarehouseById,
  updateWarehouse,
  deleteWarehouse,
  searchWarehouse,
} = require('../controllers/warehouse.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createWarehouseValidationSchema,
  updateWarehouseValidationSchema,
} = require('../validation/warehouseValidation.js');

/**
 * @swagger
 * /warehouses/createWarehouse:
 *   post:
 *     summary: Yangi Warehouse yaratish
 *     tags: [Warehouses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - city
 *             properties:
 *               name:
 *                 type: string
 *                 example: Asosiy ombor
 *               city:
 *                 type: string
 *                 example: Toshkent
 *               address:
 *                 type: string
 *                 example: Sergeli 5
 *               phone_number:
 *                 type: string
 *                 example: "+998901234567"
 *     responses:
 *       201:
 *         description: Warehouse yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
/**
 * @swagger
 * /warehouses/create:
 *   post:
 *     summary: Yangi Warehouse yaratish
 *     tags: [Warehouses]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - city
 *             properties:
 *               name:
 *                 type: string
 *                 example: Asosiy ombor
 *               city:
 *                 type: string
 *                 example: Toshkent
 *               address:
 *                 type: string
 *                 example: Sergeli 5
 *               phone_number:
 *                 type: string
 *                 example: "+998901234567"
 *     responses:
 *       201:
 *         description: Warehouse yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
warehouse.post(['/create', '/createWarehouse'], validationSchema(createWarehouseValidationSchema), createWarehouse);

/**
 * @swagger
 * /warehouses/getWarehouses:
 *   get:
 *     summary: Barcha Warehouse larni olish
 *     tags: [Warehouses]
 *     responses:
 *       200:
 *         description: Barcha Warehouse ro'yxati
 *       500:
 *         description: Server xatosi
 */
/**
 * @swagger
 * /warehouses/all:
 *   get:
 *     summary: Barcha Warehouse larni olish
 *     tags: [Warehouses]
 *     responses:
 *       200:
 *         description: Barcha Warehouse ro'yxati
 *       500:
 *         description: Server xatosi
 */
warehouse.get(['/all', '/getWarehouses'], getWarehouses);

/**
 * @swagger
 * /warehouses/getWarehouse/{id}:
 *   get:
 *     summary: Warehouse ni ID bo'yicha olish
 *     tags: [Warehouses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Warehouse IDsi
 *     responses:
 *       200:
 *         description: Warehouse topildi
 *       404:
 *         description: Warehouse topilmadi
 *       500:
 *         description: Server xatosi
 */
/**
 * @swagger
 * /warehouses/{id}:
 *   get:
 *     summary: Warehouse ni ID bo'yicha olish
 *     tags: [Warehouses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Warehouse topildi
 *       404:
 *         description: Warehouse topilmadi
 */
warehouse.get('/searchWarehouse', searchWarehouse);

warehouse.get(['/:id', '/getWarehouse/:id'], getWarehouseById);

/**
 * @swagger
 * /warehouses/updateWarehouse/{id}:
 *   put:
 *     summary: Warehouse ni yangilash
 *     tags: [Warehouses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan Warehouse IDsi
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: Asosiy ombor
 *               city:
 *                 type: string
 *                 example: Toshkent
 *               address:
 *                 type: string
 *                 example: Sergeli 5
 *               phone_number:
 *                 type: string
 *                 example: "+998901234567"
 *     responses:
 *       200:
 *         description: Warehouse muvaffaqiyatli yangilandi
 *       404:
 *         description: Warehouse topilmadi
 *       500:
 *         description: Server xatosi
 */
/**
 * @swagger
 * /warehouses/{id}:
 *   put:
 *     summary: Warehouse ni yangilash
 *     tags: [Warehouses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               city:
 *                 type: string
 *               address:
 *                 type: string
 *               phone_number:
 *                 type: string
 *     responses:
 *       200:
 *         description: Warehouse yangilandi
 *       404:
 *         description: Warehouse topilmadi
 */
warehouse.put(['/:id', '/updateWarehouse/:id'], validationSchema(updateWarehouseValidationSchema), updateWarehouse);

/**
 * @swagger
 * /warehouses/deleteWarehouse/{id}:
 *   delete:
 *     summary: Warehouse ni o'chirish
 *     tags: [Warehouses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan Warehouse IDsi
 *     responses:
 *       200:
 *         description: Warehouse muvaffaqiyatli o'chirildi
 *       404:
 *         description: Warehouse topilmadi
 *       500:
 *         description: Server xatosi
 */
/**
 * @swagger
 * /warehouses/{id}:
 *   delete:
 *     summary: Warehouse ni o'chirish
 *     tags: [Warehouses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Warehouse o'chirildi
 *       404:
 *         description: Warehouse topilmadi
 */
warehouse.delete(['/:id', '/deleteWarehouse/:id'], deleteWarehouse);

/**
 * @swagger
 * /warehouses/searchWarehouse:
 *   get:
 *     summary: Warehouse qidirish
 *     tags: [Warehouses]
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

module.exports = { warehouse };
