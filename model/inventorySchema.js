const { Schema, model } = require('mongoose');

const inventorySchema = new Schema({
  product_id: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  warehouse_id: { type: Schema.Types.ObjectId, ref: 'Warehouse', required: true },
  quantity: { type: Number, required: true },
  updated_at: { type: Date, default: Date.now },
}, { timestamps: true });

inventorySchema.index({ product_id: 1, warehouse_id: 1 }, { unique: true });

const Inventory = model('Inventory', inventorySchema);
module.exports = { Inventory };
