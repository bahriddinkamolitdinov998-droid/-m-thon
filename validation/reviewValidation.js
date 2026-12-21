const Joi = require('joi');

const createReviewValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).required(),
  product_id: Joi.string().hex().length(24).required(),
  rating: Joi.number().required(),
  comment: Joi.string().optional(),
});

const updateReviewValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).optional(),
  product_id: Joi.string().hex().length(24).optional(),
  rating: Joi.number().optional(),
  comment: Joi.string().optional(),
});

module.exports = {
  createReviewValidationSchema,
  updateReviewValidationSchema,
};
