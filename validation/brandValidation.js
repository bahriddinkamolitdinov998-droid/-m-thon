const Joi = require('joi');

const createBrandValidationSchema = Joi.object({
  name: Joi.string().trim().max(80).required(),
  country: Joi.string().trim().max(60).optional(),
  website: Joi.string().trim().max(120).optional(),
});

const updateBrandValidationSchema = Joi.object({
  name: Joi.string().trim().max(80).optional(),
  country: Joi.string().trim().max(60).optional(),
  website: Joi.string().trim().max(120).optional(),
});

module.exports = {
  createBrandValidationSchema,
  updateBrandValidationSchema,
};
