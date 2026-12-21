const { Schema, model } = require('mongoose');

const categorySchema = new Schema({
  parent_id: { type: Schema.Types.ObjectId, ref: 'Category', default: null },
  name: { type: String, required: true, maxlength: 80 },
  slug: { type: String, required: true, unique: true, maxlength: 80 },
});

const Category = model('Category', categorySchema, 'categories');
module.exports = { Category };
