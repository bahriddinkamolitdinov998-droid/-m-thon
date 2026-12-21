const Joi = require('joi');

const createCouponValidationSchema = Joi.object({
  code: Joi.string().trim().max(30).required(),
  discount_percent: Joi.number().min(0).max(100).required(),
  valid_from: Joi.date().required(),
  valid_to: Joi.date().required(),
  usage_limit: Joi.number().min(0).optional(),
  is_active: Joi.boolean().optional(),
});

const updateCouponValidationSchema = Joi.object({
  code: Joi.string().trim().max(30).optional(),
  discount_percent: Joi.number().min(0).max(100).optional(),
  valid_from: Joi.date().optional(),
  valid_to: Joi.date().optional(),
  usage_limit: Joi.number().min(0).optional(),
  is_active: Joi.boolean().optional(),
});

module.exports = {
  createCouponValidationSchema,
  updateCouponValidationSchema,
};
