const Joi = require('joi');

const createWarehouseValidationSchema = Joi.object({
  name: Joi.string().trim().max(80).required(),
  city: Joi.string().trim().max(60).required(),
  address: Joi.string().trim().max(150).optional(),
  phone_number: Joi.string().pattern(/^\+998\d{9}$/).optional(),
});

const updateWarehouseValidationSchema = Joi.object({
  name: Joi.string().trim().max(80).optional(),
  city: Joi.string().trim().max(60).optional(),
  address: Joi.string().trim().max(150).optional(),
  phone_number: Joi.string().pattern(/^\+998\d{9}$/).optional(),
});

module.exports = {
  createWarehouseValidationSchema,
  updateWarehouseValidationSchema,
};
