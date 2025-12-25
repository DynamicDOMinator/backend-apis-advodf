const mongoose = require("mongoose");

function connectDB() {
  const uri =
    process.env.MONGODB_URI || "mongodb://localhost:27017/adventure_dashboard";
  mongoose.set("strictQuery", true);
  mongoose
    .connect(uri, {})
    .then(() => {
      console.log("MongoDB connected");
    })
    .catch((err) => {
      console.error("MongoDB connection error", err.message);
      process.exit(1);
    });
}

module.exports = connectDB;
