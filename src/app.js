const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const path = require("path");
require("./config/uploads");
require("./config/bootstrapAdmin");
const requireAuthOnPost = require("./middleware/requireAuthOnPost");
const authRoutes = require("./routes/authRoutes");
const popupRoutes = require("./routes/popupRoutes");
const tripRoutes = require("./routes/tripRoutes");
const activityRoutes = require("./routes/activityRoutes");
const tickerRoutes = require("./routes/tickerRoutes");
const partnerRoutes = require("./routes/partnerRoutes");

connectDB();

const app = express();
app.set("trust proxy", 1);
app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));
app.use(requireAuthOnPost);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/popup", popupRoutes);
app.use("/api/trips", tripRoutes);
app.use("/api/activities", activityRoutes);
app.use("/api/ticker", tickerRoutes);
app.use("/api/partners", partnerRoutes);

module.exports = app;
