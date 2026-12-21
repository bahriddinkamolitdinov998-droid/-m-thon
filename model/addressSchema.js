const { Schema, model } = require('mongoose');

const addressSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  city: { type: String, required: true },
  district: { type: String },
  street: { type: String, required: true },
  house_number: { type: String },
  postal_code: { type: String },
  is_default: { type: Boolean, default: false },
}, { timestamps: true });

const Address = model('Address', addressSchema);
module.exports = { Address };
