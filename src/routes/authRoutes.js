const express = require('express');
const { login, loginValidators } = require('../controllers/authController');

const router = express.Router();

router.post('/login', loginValidators, login);

module.exports = router;

