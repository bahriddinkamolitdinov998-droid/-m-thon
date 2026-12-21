const { Schema, model } = require('mongoose');

const userSchema = new Schema({
  first_name: { type: String, required: true, maxlength: 50 },
  last_name: { type: String, required: true, maxlength: 50 },
  email: { type: String, required: true, unique: true, maxlength: 120 },
  phone_number: { type: String, maxlength: 20 },
  password_hash: { type: String, required: true, maxlength: 255 },
  birth_date: { type: Date },
  is_active: { type: Boolean, default: true },
  created_at: { type: Date, default: Date.now },
});

const User = model('User', userSchema, 'users');
module.exports = { User };
