const { Schema, model } = require('mongoose');

const categorySchema = new Schema({
  parent_id: { type: Schema.Types.ObjectId, ref: 'Category', default: null },
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
}, { timestamps: true });

const Category = model('Category', categorySchema);
module.exports = { Category };
