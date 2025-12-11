const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');
const Text = require('../models/Text');
const User = require('../models/User');

// Get available texts
router.get('/texts', async (req, res) => {
  try {
    const texts = await Text.find({}).sort({ difficulty: 1, createdAt: 1 }).limit(200);
    res.json(texts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Protected: post a session (update user stats)
router.post('/session', auth, async (req, res) => {
  try {
    const { targetText, elapsedMs, correctChars, totalTyped, wpm, accuracy } = req.body;
    if (typeof correctChars !== 'number' || typeof totalTyped !== 'number') {
      return res.status(400).json({ message: 'Invalid session data' });
    }

    const user = await User.findById(req.userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    user.sessions.push({ targetText, elapsedMs, correctChars, totalTyped, wpm, accuracy });

    // Update aggregates
    user.stats.totalSessions = (user.stats.totalSessions || 0) + 1;
    const sessionsCount = user.sessions.length;
    const sumAccuracy = user.sessions.reduce((s, sess) => s + (sess.accuracy || 0), 0);
    const sumWPM = user.sessions.reduce((s, sess) => s + (sess.wpm || 0), 0);

    user.stats.avgAccuracy = +(sumAccuracy / sessionsCount).toFixed(2);
    user.stats.avgWPM = +(sumWPM / sessionsCount).toFixed(2);

    await user.save();
    res.json({ message: 'Session saved', stats: user.stats, lastSession: user.sessions[user.sessions.length-1] });
  } catch (err) {
    console.error('Session error', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user stats (protected)
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select('-passwordHash');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
