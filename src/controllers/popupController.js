const { body, validationResult } = require("express-validator");
const Popup = require("../models/Popup");

const setValidators = [body("enabled").optional().isBoolean()];

async function setPopup(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });
  const f =
    req.file ||
    (req.files &&
      ((req.files.image && req.files.image[0]) ||
        (req.files.img && req.files.img[0])));
  if (!f) return res.status(400).json({ error: "Image file is required" });
  const { enabled = true } = req.body;
  const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${f.filename}`;
  const doc = await Popup.findOneAndUpdate(
    {},
    { imageUrl, enabled },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  res.json(doc);
}

async function getPopup(req, res) {
  const doc = await Popup.findOne({});
  if (!doc || !doc.enabled) return res.status(404).json({ error: "Not found" });
  const j = doc.toObject();
  if (typeof j.imageUrl === "string" && j.imageUrl.startsWith("/uploads/")) {
    j.imageUrl = `${req.protocol}://${req.get("host")}${j.imageUrl}`;
  }
  res.json(j);
}

module.exports = { setPopup, getPopup, setValidators };
