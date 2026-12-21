const { Schema, model } = require('mongoose');

const orderSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  address_id: { type: Schema.Types.ObjectId, ref: 'Address', required: true },
  coupon_id: { type: Schema.Types.ObjectId, ref: 'Coupon', default: null },
  status: { type: String, required: true, maxlength: 20 },
  total_amount: { type: Number, required: true },
  ordered_at: { type: Date, default: Date.now },
  delivered_at: { type: Date },
});

const Order = model('Order', orderSchema, 'orders');
module.exports = { Order };
