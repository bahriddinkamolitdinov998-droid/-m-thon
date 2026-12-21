const { Schema, model } = require('mongoose');

const cartItemSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  product_id: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  added_at: { type: Date, default: Date.now },
}, { timestamps: true });

cartItemSchema.index({ user_id: 1, product_id: 1 }, { unique: true });

const CartItem = model('CartItem', cartItemSchema);
module.exports = { CartItem };
