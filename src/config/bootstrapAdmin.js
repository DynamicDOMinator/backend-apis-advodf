const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Admin = require("../models/Admin");

async function ensureAdmin() {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    console.log("ADMIN_EMAIL or ADMIN_PASSWORD not set; skip admin bootstrap");
    return;
  }
  const existing = await Admin.findOne({ email });
  if (existing) {
    console.log(`Admin exists: ${email}`);
    return;
  }
  const passwordHash = await bcrypt.hash(password, 10);
  await Admin.create({ email, passwordHash });
  console.log(`Admin created: ${email}`);
}

mongoose.connection.once("open", () => {
  ensureAdmin().catch((e) => console.error("Admin bootstrap error", e.message));
});

module.exports = {};
