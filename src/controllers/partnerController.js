const { body, validationResult, param } = require("express-validator");
const Partner = require("../models/Partner");

const createValidators = [
  body("imageUrl").optional().isString(),
  body("link").optional().isString(),
];

async function createPartner(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });
  const f =
    req.file ||
    (req.files &&
      ((req.files.image && req.files.image[0]) ||
        (req.files.img && req.files.img[0])));
  if (!f && !req.body.imageUrl)
    return res.status(400).json({ error: "Image file is required" });
  const imageUrl =
    req.body.imageUrl ||
    `${req.protocol}://${req.get("host")}/uploads/${f.filename}`;
  const doc = await Partner.create({ imageUrl, link: req.body.link });
  res.status(201).json(doc);
}

async function getPartners(req, res) {
  const docs = await Partner.find({}).sort({ createdAt: -1 });
  const arr = docs.map((d) => {
    const j = d.toObject();
    if (typeof j.imageUrl === "string" && j.imageUrl.startsWith("/uploads/")) {
      j.imageUrl = `${req.protocol}://${req.get("host")}${j.imageUrl}`;
    }
    return j;
  });
  res.json(arr);
}

const bulkValidators = [body("links").optional()];

async function createBulkPartners(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });
  let links = req.body.links;
  if (typeof links === "string") {
    try {
      links = JSON.parse(links);
    } catch (_) {
      links = undefined;
    }
  }
  const files = req.files || [];
  if (!files.length)
    return res.status(400).json({ error: "Image files are required" });
  const created = [];
  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    const imageUrl = `${req.protocol}://${req.get("host")}/uploads/${
      f.filename
    }`;
    const link = Array.isArray(links) && links[i] ? links[i] : undefined;
    const doc = await Partner.create({ imageUrl, link });
    const j = doc.toObject();
    created.push(j);
  }
  res.status(201).json(created);
}

const idValidators = [param("id").isMongoId()];

async function deletePartner(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });
  const doc = await Partner.findByIdAndDelete(req.params.id);
  if (!doc) return res.status(404).json({ error: "Not found" });
  res.json({ success: true });
}

module.exports = {
  createPartner,
  getPartners,
  createValidators,
  createBulkPartners,
  bulkValidators,
  deletePartner,
  idValidators,
};
