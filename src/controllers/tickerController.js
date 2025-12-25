const { body, validationResult } = require("express-validator");
const Ticker = require("../models/Ticker");

const setValidators = [
  body("text_en").isString().isLength({ min: 1 }),
  body("text_ar").isString().isLength({ min: 1 }),
];

async function setTicker(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { text_en, text_ar } = req.body;
  const doc = await Ticker.findOneAndUpdate(
    {},
    { text_en, text_ar },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  res.json(doc);
}

async function getTicker(req, res) {
  const doc = await Ticker.findOne({});
  if (!doc) return res.status(404).json({ error: "Not found" });
  res.json(doc);
}

module.exports = { setTicker, getTicker, setValidators };

