const mongoose = require('mongoose');

const statsSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  videoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Video' },
  views: { type: Number, default: 0 },
  totalWatched: { type: Number, default: 0 },
  skipIntro: { type: Number, default: 0 },
  playCount: { type: Number, default: 0 },
  pauseCount: { type: Number, default: 0 },
  seekEvents: { type: Array, default: [] },
  volumeChanges: { type: Array, default: [] },
  qualityChanges: { type: Array, default: [] },
  createdAt: { type: Date, default: Date.now }
}, { versionKey: false }); // 👈 disables the __v field

module.exports = mongoose.model('Stats', statsSchema);
