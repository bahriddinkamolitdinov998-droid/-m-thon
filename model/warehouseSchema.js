const { Schema, model } = require('mongoose');

const warehouseSchema = new Schema({
  name: { type: String, required: true },
  city: { type: String, required: true },
  address: { type: String },
  phone_number: { type: String },
}, { timestamps: true });

const Warehouse = model('Warehouse', warehouseSchema);
module.exports = { Warehouse };
