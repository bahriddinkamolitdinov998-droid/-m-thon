const Joi = require('joi');

const createProductValidationSchema = Joi.object({
  category_id: Joi.string().hex().length(24).required(),
  brand_id: Joi.string().hex().length(24).optional(),
  name: Joi.string().max(150).required(),
  description: Joi.string().optional(),
  price: Joi.number().required(),
  discount_percent: Joi.number().optional(),
  is_active: Joi.boolean().optional(),
});

const updateProductValidationSchema = Joi.object({
  category_id: Joi.string().hex().length(24).optional(),
  brand_id: Joi.string().hex().length(24).optional(),
  name: Joi.string().max(150).optional(),
  description: Joi.string().optional(),
  price: Joi.number().optional(),
  discount_percent: Joi.number().optional(),
  is_active: Joi.boolean().optional(),
});

module.exports = {
  createProductValidationSchema,
  updateProductValidationSchema,
};
