const { Schema, model } = require('mongoose');

const brandSchema = new Schema({
  name: { type: String, required: true, unique: true },
  country: { type: String },
  website: { type: String },
}, { timestamps: true });

const Brand = model('Brand', brandSchema);
module.exports = { Brand };
