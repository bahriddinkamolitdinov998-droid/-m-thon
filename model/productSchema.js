const { Schema, model } = require('mongoose');

const productSchema = new Schema({
  category_id: { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  brand_id: { type: Schema.Types.ObjectId, ref: 'Brand', default: null },
  name: { type: String, required: true },
  description: { type: String },
  price: { type: Number, required: true },
  discount_percent: { type: Number, default: 0 },
  is_active: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now },
}, { timestamps: true });

const Product = model('Product', productSchema);
module.exports = { Product };
