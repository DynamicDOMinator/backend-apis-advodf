const mongoose = require('mongoose');

const ActivityHeroSchema = new mongoose.Schema(
  {
    imageUrl: { type: String, required: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('ActivityHero', ActivityHeroSchema);

