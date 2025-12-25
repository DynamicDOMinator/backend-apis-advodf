const express = require("express");
const {
  setPopup,
  getPopup,
  setValidators,
} = require("../controllers/popupController");
const upload = require("../middleware/upload");

const router = express.Router();

router.post(
  "/",
  upload.fields([{ name: "image", maxCount: 1 }, { name: "img", maxCount: 1 }]),
  setValidators,
  setPopup
);
router.get("/", getPopup);

module.exports = router;
