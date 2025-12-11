const mongoose = require('mongoose');

const textSchema = new mongoose.Schema({
  content: { type: String, required: true },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], default: 'easy' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Text', textSchema);
