const { Schema, model } = require('mongoose');

const userSchema = new Schema({
  first_name: { type: String, required: true },
  last_name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  phone_number: { type: String },
  password_hash: { type: String, required: true },
  birth_date: { type: Date },
  is_active: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now },
}, { timestamps: true });

const User = model('User', userSchema);
module.exports = { User };
