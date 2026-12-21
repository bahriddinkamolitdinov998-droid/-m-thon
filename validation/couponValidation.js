const Joi = require('joi');

const createCouponValidationSchema = Joi.object({
  code: Joi.string().max(30).required(),
  discount_percent: Joi.number().required(),
  valid_from: Joi.date().required(),
  valid_to: Joi.date().required(),
  usage_limit: Joi.number().optional(),
  is_active: Joi.boolean().optional(),
});

const updateCouponValidationSchema = Joi.object({
  code: Joi.string().max(30).optional(),
  discount_percent: Joi.number().optional(),
  valid_from: Joi.date().optional(),
  valid_to: Joi.date().optional(),
  usage_limit: Joi.number().optional(),
  is_active: Joi.boolean().optional(),
});

module.exports = {
  createCouponValidationSchema,
  updateCouponValidationSchema,
};
