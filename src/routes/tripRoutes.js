const express = require("express");
const {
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
} = require("../controllers/tripController");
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
  createTrip
);
router.get("/", getTrips);
router.get("/:id", idValidators, getTripById);
router.put(
  "/:id",
  verifyToken,
  upload.fields([
    { name: "img", maxCount: 1 },
    { name: "image", maxCount: 1 },
  ]),
  idValidators,
  updateValidators,
  updateTrip
);
router.delete("/:id", verifyToken, idValidators, deleteTrip);
router.put(
  "/:id/fridays",
  verifyToken,
  idValidators,
  updateFridayLinksValidators,
  updateFridayLinks
);

module.exports = router;
