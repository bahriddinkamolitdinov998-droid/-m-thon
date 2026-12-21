const { Schema, model } = require('mongoose');

const tagSchema = new Schema({
  name: { type: String, required: true, unique: true, maxlength: 50 },
});

const Tag = model('Tag', tagSchema, 'tags');
module.exports = { Tag };
