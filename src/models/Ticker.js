const mongoose = require("mongoose");

const TickerSchema = new mongoose.Schema(
  {
    text_en: { type: String, required: true },
    text_ar: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Ticker", TickerSchema);

