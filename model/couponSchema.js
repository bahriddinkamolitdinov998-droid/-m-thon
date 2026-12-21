const { Schema, model } = require('mongoose');

const couponSchema = new Schema({
  code: { type: String, required: true, unique: true },
  discount_percent: { type: Number, required: true },
  valid_from: { type: Date, required: true },
  valid_to: { type: Date, required: true },
  usage_limit: { type: Number },
  is_active: { type: Boolean, default: true },
}, { timestamps: true });

const Coupon = model('Coupon', couponSchema);
module.exports = { Coupon };
