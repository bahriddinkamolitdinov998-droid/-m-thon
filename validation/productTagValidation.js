const Joi = require('joi');

const createProductTagValidationSchema = Joi.object({
  product_id: Joi.string().hex().length(24).required(),
  tag_id: Joi.string().hex().length(24).required(),
});

const updateProductTagValidationSchema = Joi.object({
  product_id: Joi.string().hex().length(24).optional(),
  tag_id: Joi.string().hex().length(24).optional(),
});

module.exports = {
  createProductTagValidationSchema,
  updateProductTagValidationSchema,
};
