const Joi = require('joi');

const createReviewValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).required(),
  product_id: Joi.string().hex().length(24).required(),
  rating: Joi.number().min(1).max(5).required(),
  comment: Joi.string().trim().optional(),
});

const updateReviewValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).optional(),
  product_id: Joi.string().hex().length(24).optional(),
  rating: Joi.number().min(1).max(5).optional(),
  comment: Joi.string().trim().optional(),
});

module.exports = {
  createReviewValidationSchema,
  updateReviewValidationSchema,
};
