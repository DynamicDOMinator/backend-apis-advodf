const { body, validationResult, param } = require("express-validator");
const Activity = require("../models/Activity");
const ActivityHero = require("../models/ActivityHero");

const createValidators = [
  body("title_en").isString().isLength({ min: 2 }),
  body("title_ar").isString().isLength({ min: 2 }),
  body("description_en").isString().isLength({ min: 2 }),
  body("description_ar").isString().isLength({ min: 2 }),
  body("imgUrl").optional().isString(),
];

async function createActivity(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });
  const f =
    req.file ||
    (req.files &&
      ((req.files.img && req.files.img[0]) ||
        (req.files.image && req.files.image[0])));
  if (!f) return res.status(400).json({ error: "Image file is required" });
  const payload = {
    ...req.body,
    imgUrl: `${req.protocol}://${req.get("host")}/uploads/${f.filename}`,
  };
  const doc = await Activity.create(payload);
  res.status(201).json(doc);
}

async function getActivities(req, res) {
  const docs = await Activity.find({}).sort({ createdAt: -1 });
  const arr = docs.map((d) => {
    const j = d.toObject();
    if (typeof j.imgUrl === "string" && j.imgUrl.startsWith("/uploads/")) {
      j.imgUrl = `${req.protocol}://${req.get("host")}${j.imgUrl}`;
    }
    return j;
  });
  res.json(arr);
}

const heroValidators = [];

async function setHero(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });
  const f =
    req.file ||
    (req.files &&
      ((req.files.image && req.files.image[0]) ||
        (req.files.img && req.files.img[0])));
  if (!f) return res.status(400).json({ error: "Image file is required" });
  const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${f.filename}`;
  const doc = await ActivityHero.findOneAndUpdate(
    {},
    { imageUrl },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );
  res.json(doc);
}

async function getHero(req, res) {
  const doc = await ActivityHero.findOne({});
  if (!doc) return res.status(404).json({ error: "Not found" });
  const j = doc.toObject();
  if (typeof j.imageUrl === "string" && j.imageUrl.startsWith("/uploads/")) {
    j.imageUrl = `${req.protocol}://${req.get("host")}${j.imageUrl}`;
  }
  res.json(j);
}

const idValidators = [param("id").isMongoId()];

async function getActivityById(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });
  const doc = await Activity.findById(req.params.id);
  if (!doc) return res.status(404).json({ error: "Not found" });
  const j = doc.toObject();
  if (typeof j.imgUrl === "string" && j.imgUrl.startsWith("/uploads/")) {
    j.imgUrl = `${req.protocol}://${req.get("host")}${j.imgUrl}`;
  }
  res.json(j);
}

const updateValidators = [
  body("title_en").optional().isString().isLength({ min: 2 }),
  body("title_ar").optional().isString().isLength({ min: 2 }),
  body("description_en").optional().isString().isLength({ min: 2 }),
  body("description_ar").optional().isString().isLength({ min: 2 }),
  body("imgUrl").optional().isString(),
];

async function updateActivity(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });
  const f =
    req.file ||
    (req.files &&
      ((req.files.img && req.files.img[0]) ||
        (req.files.image && req.files.image[0])));
  const update = { ...req.body };
  if (f) {
    update.imgUrl = `${req.protocol}://${req.get("host")}/uploads/${
      f.filename
    }`;
  }
  const doc = await Activity.findByIdAndUpdate(req.params.id, update, {
    new: true,
  });
  if (!doc) return res.status(404).json({ error: "Not found" });
  const j = doc.toObject();
  if (typeof j.imgUrl === "string" && j.imgUrl.startsWith("/uploads/")) {
    j.imgUrl = `${req.protocol}://${req.get("host")}${j.imgUrl}`;
  }
  res.json(j);
}

async function deleteActivity(req, res) {
  const doc = await Activity.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ error: "Not found" });
  res.json({ success: true });
}

module.exports = {
  createActivity,
  getActivities,
  setHero,
  getHero,
  createValidators,
  heroValidators,
  getActivityById,
  updateActivity,
  deleteActivity,
  idValidators,
  updateValidators,
};
