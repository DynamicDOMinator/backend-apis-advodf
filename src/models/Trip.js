const mongoose = require("mongoose");

const TripSchema = new mongoose.Schema(
  {
    title_en: { type: String, required: true },
    title_ar: { type: String, required: true },
    description_en: { type: String },
    description_ar: { type: String },
    time_range_en: { type: String },
    time_range_ar: { type: String },
    price: { type: Number, required: true },
    currency: { type: String, default: "SAR" },
    location_en: { type: String },
    location_ar: { type: String },
    map_url: { type: String },
    imgUrl: { type: String, required: true },
    sooner: { type: Boolean, default: false },
    startDate: { type: Date },
    endDate: { type: Date },
    dates: [{ type: Date }],
    fridayLinks: [
      {
        date: { type: Date, required: true },
        link: { type: String },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Trip", TripSchema);
