const mongoose = require("mongoose");

const sessionSchema = new mongoose.Schema({
  name: String,
  active: { type: Boolean, default: false },
  startedAt: Date,
  endedAt: Date,
});

module.exports = mongoose.model("Session", sessionSchema);
