const Joi = require('joi');

const createProductValidationSchema = Joi.object({
  category_id: Joi.string().hex().length(24).required(),
  brand_id: Joi.string().hex().length(24).optional(),
  name: Joi.string().trim().max(150).required(),
  description: Joi.string().trim().optional(),
  price: Joi.number().min(0).required(),
  discount_percent: Joi.number().min(0).max(100).optional(),
  is_active: Joi.boolean().optional(),
});

const updateProductValidationSchema = Joi.object({
  category_id: Joi.string().hex().length(24).optional(),
  brand_id: Joi.string().hex().length(24).optional(),
  name: Joi.string().trim().max(150).optional(),
  description: Joi.string().trim().optional(),
  price: Joi.number().min(0).optional(),
  discount_percent: Joi.number().min(0).max(100).optional(),
  is_active: Joi.boolean().optional(),
});

module.exports = {
  createProductValidationSchema,
  updateProductValidationSchema,
};
