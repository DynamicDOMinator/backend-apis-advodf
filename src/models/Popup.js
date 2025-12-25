const mongoose = require('mongoose');

const PopupSchema = new mongoose.Schema(
  {
    imageUrl: { type: String, required: true },
    enabled: { type: Boolean, default: true }
  },
  { timestamps: true }
);

module.exports = mongoose.model('Popup', PopupSchema);

