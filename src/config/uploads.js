const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'uploads');
try {
  fs.mkdirSync(dir, { recursive: true });
} catch (e) {}

module.exports = {};

