const mongoose = require("mongoose");

const ActivitySchema = new mongoose.Schema(
  {
    title_en: { type: String, required: true },
    title_ar: { type: String, required: true },
    description_en: { type: String, required: true },
    description_ar: { type: String, required: true },
    imgUrl: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Activity", ActivitySchema);
