const mongoose = require("mongoose");

const PartnerSchema = new mongoose.Schema(
  {
    imageUrl: { type: String, required: true },
    link: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Partner", PartnerSchema);

