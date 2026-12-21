const Joi = require('joi');

const createTagValidationSchema = Joi.object({
  name: Joi.string().max(50).required(),
});

const updateTagValidationSchema = Joi.object({
  name: Joi.string().max(50).optional(),
});

module.exports = {
  createTagValidationSchema,
  updateTagValidationSchema,
};
