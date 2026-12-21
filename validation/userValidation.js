const Joi = require('joi');

const createUserValidationSchema = Joi.object({
  first_name: Joi.string().max(50).required(),
  last_name: Joi.string().max(50).required(),
  email: Joi.string().max(120).required(),
  phone_number: Joi.string().max(20).optional(),
  password_hash: Joi.string().max(255).required(),
  birth_date: Joi.date().optional(),
  is_active: Joi.boolean().optional(),
});

const updateUserValidationSchema = Joi.object({
  first_name: Joi.string().max(50).optional(),
  last_name: Joi.string().max(50).optional(),
  email: Joi.string().max(120).optional(),
  phone_number: Joi.string().max(20).optional(),
  password_hash: Joi.string().max(255).optional(),
  birth_date: Joi.date().optional(),
  is_active: Joi.boolean().optional(),
});

module.exports = {
  createUserValidationSchema,
  updateUserValidationSchema,
};
