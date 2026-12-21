const Joi = require('joi');

const createCartItemValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).required(),
  product_id: Joi.string().hex().length(24).required(),
  quantity: Joi.number().min(1).required(),
});

const updateCartItemValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).optional(),
  product_id: Joi.string().hex().length(24).optional(),
  quantity: Joi.number().min(1).optional(),
});

module.exports = {
  createCartItemValidationSchema,
  updateCartItemValidationSchema,
};
