const { Schema, model } = require('mongoose');

const reviewSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  product_id: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  rating: { type: Number, required: true },
  comment: { type: String },
  created_at: { type: Date, default: Date.now },
}, { timestamps: true });

const Review = model('Review', reviewSchema);
module.exports = { Review };
