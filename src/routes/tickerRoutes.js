const express = require("express");
const { setTicker, getTicker, setValidators } = require("../controllers/tickerController");

const router = express.Router();

router.post("/", setValidators, setTicker);
router.get("/", getTicker);

module.exports = router;

