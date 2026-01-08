const express = require('express');
const Stats = require('../models/Stats');
const router = express.Router();

// Save or update stats
router.post('/', async (req, res) => {
  try {
    const { userId, videoId, stats, newView } = req.body;

    if (!userId || !videoId || !stats) {
      return res.status(400).json({ error: 'Missing userId, videoId, or stats' });
    }

    const updateQuery = {
      $set: {
        totalWatched: stats.totalWatched || 0,
        skipIntro: stats.skipIntro || 0,
        seekEvents: stats.seekEvents || [],
        volumeChanges: stats.volumeChanges || [],
        qualityChanges: stats.qualityChanges || [],
      },
      $inc: {
        playCount: stats.playCount || 0,
        pauseCount: stats.pauseCount || 0,
      },
    };

    // Only increment views when explicitly told
    if (newView) updateQuery.$inc.views = 1;

    const updatedStats = await Stats.findOneAndUpdate(
      { userId, videoId },
      updateQuery,
      { upsert: true, new: true }
    );

    res.json({ message: '✅ Stats updated', updatedStats });
  } catch (err) {
    console.error('Stats saving error:', err);
    res.status(500).json({ error: 'Saving stats failed', details: err.message });
  }
});

router.get('/:userId', async (req, res) => {
  try {
    const stats = await Stats.find({ userId: req.params.userId }).populate('videoId', 'title');
    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch stats', details: err.message });
  }
});

module.exports = router;
