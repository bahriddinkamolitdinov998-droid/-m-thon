const Joi = require('joi');

const createOrderValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).required(),
  address_id: Joi.string().hex().length(24).required(),
  coupon_id: Joi.string().hex().length(24).optional(),
  status: Joi.string().trim().max(20).required(),
  total_amount: Joi.number().min(0).required(),
  delivered_at: Joi.date().optional(),
});

const updateOrderValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).optional(),
  address_id: Joi.string().hex().length(24).optional(),
  coupon_id: Joi.string().hex().length(24).optional(),
  status: Joi.string().trim().max(20).optional(),
  total_amount: Joi.number().min(0).optional(),
  delivered_at: Joi.date().optional(),
});

module.exports = {
  createOrderValidationSchema,
  updateOrderValidationSchema,
};
