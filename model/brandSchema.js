const { Schema, model } = require('mongoose');

const brandSchema = new Schema({
  name: { type: String, required: true, unique: true, maxlength: 80 },
  country: { type: String, maxlength: 60 },
  website: { type: String, maxlength: 120 },
});

const Brand = model('Brand', brandSchema, 'brands');
module.exports = { Brand };
