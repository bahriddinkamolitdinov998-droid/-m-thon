const Joi = require('joi');

const createInventoryValidationSchema = Joi.object({
  product_id: Joi.string().hex().length(24).required(),
  warehouse_id: Joi.string().hex().length(24).required(),
  quantity: Joi.number().min(0).required(),
});

const updateInventoryValidationSchema = Joi.object({
  product_id: Joi.string().hex().length(24).optional(),
  warehouse_id: Joi.string().hex().length(24).optional(),
  quantity: Joi.number().min(0).optional(),
});

module.exports = {
  createInventoryValidationSchema,
  updateInventoryValidationSchema,
};
