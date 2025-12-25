const { body, validationResult, param } = require("express-validator");
const Trip = require("../models/Trip");

const createValidators = [
  body("title_en").isString().isLength({ min: 2 }),
  body("title_ar").isString().isLength({ min: 2 }),
  body("price").isFloat({ gt: 0 }),
  body("imgUrl").optional().isString(),
  body("description_en").optional().isString(),
  body("description_ar").optional().isString(),
  body("time_range_en").optional().isString(),
  body("time_range_ar").optional().isString(),
  body("location_en").optional().isString(),
  body("location_ar").optional().isString(),
  body("map_url").optional().isString(),
  body("sooner").optional().isBoolean(),
  body("startDate").optional().isISO8601(),
  body("endDate").optional().isISO8601(),
  body("dates").optional().isArray(),
  body("fridayLinks").optional(),
];

async function createTrip(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });
  const f =
    req.file ||
    (req.files &&
      ((req.files.img && req.files.img[0]) ||
        (req.files.image && req.files.image[0])));
  if (!f && !req.body.imgUrl)
    return res.status(400).json({ error: "Image file is required" });
  const payload = {
    ...req.body,
    imgUrl:
      req.body.imgUrl ||
      `${req.protocol}://${req.get("host")}/uploads/${f.filename}`,
  };
  if (typeof payload.price === "string")
    payload.price = parseFloat(payload.price);
  if (typeof payload.fridayLinks === "string") {
    try {
      payload.fridayLinks = JSON.parse(payload.fridayLinks);
    } catch (_) {}
  }
  const trip = await Trip.create(payload);
  res.status(201).json(trip);
}

function computeNextDate(trip) {
  const now = new Date();
  const candidates = [];
  if (trip.startDate && trip.startDate >= now) candidates.push(trip.startDate);
  if (trip.endDate && trip.endDate >= now) candidates.push(trip.endDate);
  if (Array.isArray(trip.dates)) {
    trip.dates.forEach((d) => {
      const date = new Date(d);
      if (date >= now) candidates.push(date);
    });
  }
  if (candidates.length === 0) return null;
  return candidates.sort((a, b) => a - b)[0];
}

function computeFridays(start, end) {
  if (!start || !end) return [];
  const s = new Date(start);
  const e = new Date(end);
  s.setHours(0, 0, 0, 0);
  e.setHours(0, 0, 0, 0);
  while (s.getDay() !== 5) s.setDate(s.getDate() + 1);
  const out = [];
  for (let d = new Date(s); d <= e; d.setDate(d.getDate() + 7)) {
    out.push(new Date(d));
  }
  return out;
}

function sameDay(a, b) {
  const da = new Date(a);
  const db = new Date(b);
  return (
    da.getUTCFullYear() === db.getUTCFullYear() &&
    da.getUTCMonth() === db.getUTCMonth() &&
    da.getUTCDate() === db.getUTCDate()
  );
}

async function getTrips(req, res) {
  const trips = await Trip.find({}).sort({ createdAt: -1 });
  const filtered = trips
    .map((t) => {
      const nextDate = computeNextDate(t);
      return { trip: t, nextDate };
    })
    .filter((x) => x.nextDate)
    .map((x) => {
      const j = x.trip.toObject();
      j.nextDate = x.nextDate;
      if (typeof j.imgUrl === "string" && j.imgUrl.startsWith("/uploads/")) {
        j.imgUrl = `${req.protocol}://${req.get("host")}${j.imgUrl}`;
      }
      const fridays = computeFridays(x.trip.startDate, x.trip.endDate).map(
        (d) => {
          let link = undefined;
          if (Array.isArray(x.trip.fridayLinks)) {
            const match = x.trip.fridayLinks.find((fl) => sameDay(fl.date, d));
            if (match) link = match.link;
          }
          return { date: d, link };
        }
      );
      j.fridays = fridays;
      return j;
    });
  res.json(filtered);
}

const idValidators = [param("id").isMongoId()];

async function getTripById(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });
  const trip = await Trip.findById(req.params.id);
  if (!trip) return res.status(404).json({ error: "Not found" });
  const j = trip.toObject();
  if (typeof j.imgUrl === "string" && j.imgUrl.startsWith("/uploads/")) {
    j.imgUrl = `${req.protocol}://${req.get("host")}${j.imgUrl}`;
  }
  const nextDate = computeNextDate(trip);
  if (nextDate) j.nextDate = nextDate;
  const fridays = computeFridays(trip.startDate, trip.endDate).map((d) => {
    let link = undefined;
    if (Array.isArray(trip.fridayLinks)) {
      const match = trip.fridayLinks.find((fl) => sameDay(fl.date, d));
      if (match) link = match.link;
    }
    return { date: d, link };
  });
  j.fridays = fridays;
  res.json(j);
}

const updateValidators = [
  body("title_en").optional().isString().isLength({ min: 2 }),
  body("title_ar").optional().isString().isLength({ min: 2 }),
  body("price").optional().isFloat({ gt: 0 }),
  body("imgUrl").optional().isString(),
  body("description_en").optional().isString(),
  body("description_ar").optional().isString(),
  body("time_range_en").optional().isString(),
  body("time_range_ar").optional().isString(),
  body("location_en").optional().isString(),
  body("location_ar").optional().isString(),
  body("map_url").optional().isString(),
  body("sooner").optional().isBoolean(),
  body("startDate").optional().isISO8601(),
  body("endDate").optional().isISO8601(),
  body("dates").optional().isArray(),
  body("fridayLinks").optional(),
];

async function updateTrip(req, res) {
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
  if (typeof update.price === "string") update.price = parseFloat(update.price);
  if (typeof update.fridayLinks === "string") {
    try {
      update.fridayLinks = JSON.parse(update.fridayLinks);
    } catch (_) {}
  }
  const trip = await Trip.findByIdAndUpdate(req.params.id, update, {
    new: true,
  });
  if (!trip) return res.status(404).json({ error: "Not found" });
  const j = trip.toObject();
  if (typeof j.imgUrl === "string" && j.imgUrl.startsWith("/uploads/")) {
    j.imgUrl = `${req.protocol}://${req.get("host")}${j.imgUrl}`;
  }
  res.json(j);
}

async function deleteTrip(req, res) {
  const trip = await Trip.findByIdAndDelete(req.params.id);
  if (!trip) return res.status(404).json({ error: "Not found" });
  res.json({ success: true });
}

const updateFridayLinksValidators = [
  body("links").isArray(),
  body("links.*.date").isISO8601(),
  body("links.*.link").isString().isLength({ min: 1 }),
];

async function updateFridayLinks(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty())
    return res.status(400).json({ errors: errors.array() });
  const { links } = req.body;
  const trip = await Trip.findById(req.params.id);
  if (!trip) return res.status(404).json({ error: "Not found" });
  const existing = Array.isArray(trip.fridayLinks) ? trip.fridayLinks : [];
  links.forEach((item) => {
    const d = new Date(item.date);
    const idx = existing.findIndex((fl) => sameDay(fl.date, d));
    if (idx >= 0) {
      existing[idx].link = item.link;
    } else {
      existing.push({ date: d, link: item.link });
    }
  });
  trip.fridayLinks = existing;
  await trip.save();
  res.json({ success: true, count: trip.fridayLinks.length });
}

module.exports = {
  createTrip,
  getTrips,
  createValidators,
  getTripById,
  updateTrip,
  deleteTrip,
  idValidators,
  updateValidators,
  updateFridayLinks,
  updateFridayLinksValidators,
};
