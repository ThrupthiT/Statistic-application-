const express = require('express');
const Video = require('../models/Video');

const router = express.Router();

// Get all videos (only title, genre, url)
router.get('/', async (req, res) => {
  try {
    const videos = await Video.find({}, 'title genre url'); // projection
    res.json(videos);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch videos' });
  }
});

// Add video (admin only in future)
router.post('/', async (req, res) => {
  try {
    const { title, url, genre } = req.body;
    if (!title || !url) {
      return res.status(400).json({ error: 'Title and URL are required' });
    }

    const video = new Video({ title, url, genre });
    await video.save();

    res.status(201).json(video);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add video' });
  }
});

module.exports = router;
