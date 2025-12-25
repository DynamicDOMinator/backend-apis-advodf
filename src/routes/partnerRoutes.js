const express = require("express");
const {
  createPartner,
  getPartners,
  createValidators,
  createBulkPartners,
  bulkValidators,
  deletePartner,
  idValidators,
} = require("../controllers/partnerController");
const upload = require("../middleware/upload");
const verifyToken = require("../middleware/auth");

const router = express.Router();

router.post(
  "/",
  verifyToken,
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "img", maxCount: 1 },
  ]),
  createValidators,
  createPartner
);
router.get("/", getPartners);
router.post(
  "/bulk",
  verifyToken,
  upload.array("images", 20),
  bulkValidators,
  createBulkPartners
);
router.delete("/:id", verifyToken, idValidators, deletePartner);

module.exports = router;
