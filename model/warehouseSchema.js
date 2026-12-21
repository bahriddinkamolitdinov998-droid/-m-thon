const { Schema, model } = require('mongoose');

const warehouseSchema = new Schema({
  name: { type: String, required: true, maxlength: 80 },
  city: { type: String, required: true, maxlength: 60 },
  address: { type: String, maxlength: 150 },
  phone_number: { type: String, maxlength: 20 },
});

const Warehouse = model('Warehouse', warehouseSchema, 'warehouses');
module.exports = { Warehouse };
