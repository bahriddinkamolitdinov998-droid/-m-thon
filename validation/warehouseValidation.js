const Joi = require('joi');

const createWarehouseValidationSchema = Joi.object({
  name: Joi.string().max(80).required(),
  city: Joi.string().max(60).required(),
  address: Joi.string().max(150).optional(),
  phone_number: Joi.string().max(20).optional(),
});

const updateWarehouseValidationSchema = Joi.object({
  name: Joi.string().max(80).optional(),
  city: Joi.string().max(60).optional(),
  address: Joi.string().max(150).optional(),
  phone_number: Joi.string().max(20).optional(),
});

module.exports = {
  createWarehouseValidationSchema,
  updateWarehouseValidationSchema,
};
