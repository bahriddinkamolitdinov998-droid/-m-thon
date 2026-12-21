const { Schema, model } = require('mongoose');

const orderItemSchema = new Schema({
  order_id: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
  product_id: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  unit_price: { type: Number, required: true },
});

const OrderItem = model('OrderItem', orderItemSchema, 'order_items');
module.exports = { OrderItem };
