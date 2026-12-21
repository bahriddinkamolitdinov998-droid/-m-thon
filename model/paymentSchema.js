const { Schema, model } = require('mongoose');

const paymentSchema = new Schema({
  order_id: { type: Schema.Types.ObjectId, ref: 'Order', required: true, unique: true },
  amount: { type: Number, required: true },
  method: { type: String, required: true, maxlength: 20 },
  status: { type: String, required: true, maxlength: 20 },
  transaction_code: { type: String, maxlength: 64 },
  paid_at: { type: Date },
});

const Payment = model('Payment', paymentSchema, 'payments');
module.exports = { Payment };
