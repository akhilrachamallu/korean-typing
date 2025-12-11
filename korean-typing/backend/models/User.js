const mongoose = require('mongoose');

const sessionSchema = new mongoose.Schema({
  targetText: String,
  elapsedMs: Number,
  correctChars: Number,
  totalTyped: Number,
  wpm: Number,
  accuracy: Number,
  createdAt: { type: Date, default: Date.now }
});

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  stats: {
    totalSessions: { type: Number, default: 0 },
    avgAccuracy: { type: Number, default: 0 },
    avgWPM: { type: Number, default: 0 }
  },
  sessions: [sessionSchema]
});

module.exports = mongoose.model('User', userSchema);
