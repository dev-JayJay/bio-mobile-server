const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const Admin = require("./models/Admin");
require("dotenv").config();


async function createAdmin() {
  await mongoose.connect(process.env.MONGO_URI);

  console.log("Connected to MongoDB...");

  const username = "admin";
  const password = "admin123";

  const passwordHash = await bcrypt.hash(password, 10);

  await Admin.create({ username, passwordHash });

  console.log("Admin user created successfully:");
  console.log("Username:", username);
  console.log("Password:", password);

  mongoose.disconnect();
}

createAdmin();
