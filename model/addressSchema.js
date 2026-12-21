const { Schema, model } = require('mongoose');

const addressSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  city: { type: String, required: true, maxlength: 60 },
  district: { type: String, maxlength: 60 },
  street: { type: String, required: true, maxlength: 120 },
  house_number: { type: String, maxlength: 10 },
  postal_code: { type: String, maxlength: 10 },
  is_default: { type: Boolean, default: false },
});

const Address = model('Address', addressSchema, 'addresses');
module.exports = { Address };
