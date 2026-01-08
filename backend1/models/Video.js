const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  title: String,
  url: String,
  genre: String
});

module.exports = mongoose.model('Video', videoSchema);
