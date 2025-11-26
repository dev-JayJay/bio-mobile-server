const Admin = require("../models/Admin");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// POST /admin/login
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });
    if (!admin) return res.json({ success: false });

    const match = await bcrypt.compare(password, admin.passwordHash);
    if (!match) return res.json({ success: false });

    
    const token = jwt.sign({ username }, "SECRET_KEY", { expiresIn: "2h" });
    res.json({ success: true, token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
