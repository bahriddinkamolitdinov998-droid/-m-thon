const Joi = require('joi');

const createAddressValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).required(),
  city: Joi.string().max(60).required(),
  district: Joi.string().max(60).optional(),
  street: Joi.string().max(120).required(),
  house_number: Joi.string().max(10).optional(),
  postal_code: Joi.string().max(10).optional(),
  is_default: Joi.boolean().optional(),
});

const updateAddressValidationSchema = Joi.object({
  user_id: Joi.string().hex().length(24).optional(),
  city: Joi.string().max(60).optional(),
  district: Joi.string().max(60).optional(),
  street: Joi.string().max(120).optional(),
  house_number: Joi.string().max(10).optional(),
  postal_code: Joi.string().max(10).optional(),
  is_default: Joi.boolean().optional(),
});

module.exports = {
  createAddressValidationSchema,
  updateAddressValidationSchema,
};
