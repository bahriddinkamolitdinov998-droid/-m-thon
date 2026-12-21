const Joi = require('joi');

const createUserValidationSchema = Joi.object({
  first_name: Joi.string().required().trim().min(2).max(50),
  last_name: Joi.string().required().trim().min(2).max(50),
  email: Joi.string().email().required().trim().max(120),
  phone_number: Joi.string().pattern(/^\+998\d{9}$/).optional(),
  password_hash: Joi.string()
    .required()
    .min(8)
    .max(30)
    .pattern(
      /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]).{8,}$/
    ),
  birth_date: Joi.date().optional(),
  is_active: Joi.boolean().optional(),
});

const updateUserValidationSchema = Joi.object({
  first_name: Joi.string().trim().min(2).max(50).optional(),
  last_name: Joi.string().trim().min(2).max(50).optional(),
  email: Joi.string().email().trim().max(120).optional(),
  phone_number: Joi.string().pattern(/^\+998\d{9}$/).optional(),
  password_hash: Joi.string().min(6).max(50).optional(),
  birth_date: Joi.date().optional(),
  is_active: Joi.boolean().optional(),
});

module.exports = {
  createUserValidationSchema,
  updateUserValidationSchema,
};
