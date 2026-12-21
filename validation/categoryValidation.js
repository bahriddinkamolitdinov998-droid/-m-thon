const Joi = require('joi');

const createCategoryValidationSchema = Joi.object({
  parent_id: Joi.string().hex().length(24).optional(),
  name: Joi.string().max(80).required(),
  slug: Joi.string().max(80).required(),
});

const updateCategoryValidationSchema = Joi.object({
  parent_id: Joi.string().hex().length(24).optional(),
  name: Joi.string().max(80).optional(),
  slug: Joi.string().max(80).optional(),
});

module.exports = {
  createCategoryValidationSchema,
  updateCategoryValidationSchema,
};
