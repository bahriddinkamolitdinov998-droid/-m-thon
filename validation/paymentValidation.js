const Joi = require('joi');

const createPaymentValidationSchema = Joi.object({
  order_id: Joi.string().hex().length(24).required(),
  amount: Joi.number().required(),
  method: Joi.string().max(20).required(),
  status: Joi.string().max(20).required(),
  transaction_code: Joi.string().max(64).optional(),
  paid_at: Joi.date().optional(),
});

const updatePaymentValidationSchema = Joi.object({
  order_id: Joi.string().hex().length(24).optional(),
  amount: Joi.number().optional(),
  method: Joi.string().max(20).optional(),
  status: Joi.string().max(20).optional(),
  transaction_code: Joi.string().max(64).optional(),
  paid_at: Joi.date().optional(),
});

module.exports = {
  createPaymentValidationSchema,
  updatePaymentValidationSchema,
};
