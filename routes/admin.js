const express = require("express");
const router = express.Router();
const { login } = require("../controllers/adminController");

router.post("/login", login);

module.exports = router;


// const bcrypt = require("bcrypt");
// const Admin = require("./models/Admin");

// const passwordHash = await bcrypt.hash("admin123", 10);
// await Admin.create({ username: "admin", passwordHash });
