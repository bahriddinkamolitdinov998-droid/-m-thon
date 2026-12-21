const { Schema, model } = require('mongoose');

const paymentSchema = new Schema({
  order_id: { type: Schema.Types.ObjectId, ref: 'Order', required: true, unique: true },
  amount: { type: Number, required: true },
  method: { type: String, required: true },
  status: { type: String, required: true },
  transaction_code: { type: String },
  paid_at: { type: Date },
}, { timestamps: true });

const Payment = model('Payment', paymentSchema);
module.exports = { Payment };
