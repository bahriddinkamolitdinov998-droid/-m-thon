const { Router } = require('express');
const inventory = Router();

const {
  createInventory,
  getInventorys,
  getInventoryById,
  updateInventory,
  deleteInventory,
} = require('../controllers/inventory.controller.js');

const validationSchema = (schema) => (req, res, next) => {
  const validationResult = schema.validate(req.body);
  if (validationResult.error) {
    return res.status(400).send(validationResult.error.details[0].message);
  }
  next();
};

const {
  createInventoryValidationSchema,
  updateInventoryValidationSchema,
} = require('../validation/inventoryValidation.js');

/**
 * @swagger
 * /inventory/createInventory:
 *   post:
 *     summary: Yangi Inventory yaratish
 *     tags: [Inventory]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - product_id
 *               - warehouse_id
 *               - quantity
 *             properties:
 *               product_id:
 *                 type: string
 *                 example: 64f000000000000000000001
 *               warehouse_id:
 *                 type: string
 *                 example: 64f000000000000000000002
 *               quantity:
 *                 type: number
 *                 example: 50
 *     responses:
 *       201:
 *         description: Inventory yaratildi
 *       400:
 *         description: Validatsiya xatosi
 *       500:
 *         description: Server xatosi
 */
inventory.post('/createInventory', validationSchema(createInventoryValidationSchema), createInventory);

/**
 * @swagger
 * /inventory/getInventorys:
 *   get:
 *     summary: Barcha Inventory larni olish
 *     tags: [Inventory]
 *     responses:
 *       200:
 *         description: Barcha Inventory ro'yxati
 *       500:
 *         description: Server xatosi
 */
inventory.get('/getInventorys', getInventorys);

/**
 * @swagger
 * /inventory/getInventory/{id}:
 *   get:
 *     summary: Inventory ni ID bo'yicha olish
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Inventory IDsi
 *     responses:
 *       200:
 *         description: Inventory topildi
 *       404:
 *         description: Inventory topilmadi
 *       500:
 *         description: Server xatosi
 */
inventory.get('/getInventory/:id', getInventoryById);

/**
 * @swagger
 * /inventory/updateInventory/{id}:
 *   put:
 *     summary: Inventory ni yangilash
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Yangilanayotgan Inventory IDsi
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
 *               warehouse_id:
 *                 type: string
 *                 example: 64f000000000000000000002
 *               quantity:
 *                 type: number
 *                 example: 50
 *     responses:
 *       200:
 *         description: Inventory muvaffaqiyatli yangilandi
 *       404:
 *         description: Inventory topilmadi
 *       500:
 *         description: Server xatosi
 */
inventory.put('/updateInventory/:id', validationSchema(updateInventoryValidationSchema), updateInventory);

/**
 * @swagger
 * /inventory/deleteInventory/{id}:
 *   delete:
 *     summary: Inventory ni o'chirish
 *     tags: [Inventory]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: O'chiriladigan Inventory IDsi
 *     responses:
 *       200:
 *         description: Inventory muvaffaqiyatli o'chirildi
 *       404:
 *         description: Inventory topilmadi
 *       500:
 *         description: Server xatosi
 */
inventory.delete('/deleteInventory/:id', deleteInventory);

module.exports = { inventory };
