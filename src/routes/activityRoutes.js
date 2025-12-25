const express = require("express");
const {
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
} = require("../controllers/activityController");
const upload = require("../middleware/upload");
const verifyToken = require("../middleware/auth");

const router = express.Router();

router.post(
  "/",
  upload.fields([
    { name: "img", maxCount: 1 },
    { name: "image", maxCount: 1 },
  ]),
  createValidators,
  createActivity
);
router.get("/", getActivities);
router.post(
  "/hero",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "img", maxCount: 1 },
  ]),
  heroValidators,
  setHero
);
router.get("/hero", getHero);

router.get("/:id", idValidators, getActivityById);
router.put(
  "/:id",
  verifyToken,
  upload.fields([
    { name: "img", maxCount: 1 },
    { name: "image", maxCount: 1 },
  ]),
  idValidators,
  updateValidators,
  updateActivity
);
router.delete("/:id", verifyToken, idValidators, deleteActivity);

module.exports = router;
