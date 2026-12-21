const Joi = require('joi');

const createOrderItemValidationSchema = Joi.object({
  order_id: Joi.string().hex().length(24).required(),
  product_id: Joi.string().hex().length(24).required(),
  quantity: Joi.number().required(),
  unit_price: Joi.number().required(),
});

const updateOrderItemValidationSchema = Joi.object({
  order_id: Joi.string().hex().length(24).optional(),
  product_id: Joi.string().hex().length(24).optional(),
  quantity: Joi.number().optional(),
  unit_price: Joi.number().optional(),
});

module.exports = {
  createOrderItemValidationSchema,
  updateOrderItemValidationSchema,
};
