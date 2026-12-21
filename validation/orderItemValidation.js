const Joi = require('joi');

const createOrderItemValidationSchema = Joi.object({
  order_id: Joi.string().hex().length(24).required(),
  product_id: Joi.string().hex().length(24).required(),
  quantity: Joi.number().min(1).required(),
  unit_price: Joi.number().min(0).required(),
});

const updateOrderItemValidationSchema = Joi.object({
  order_id: Joi.string().hex().length(24).optional(),
  product_id: Joi.string().hex().length(24).optional(),
  quantity: Joi.number().min(1).optional(),
  unit_price: Joi.number().min(0).optional(),
});

module.exports = {
  createOrderItemValidationSchema,
  updateOrderItemValidationSchema,
};
