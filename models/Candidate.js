const mongoose = require("mongoose");

const candidateSchema = new mongoose.Schema({
  name: String,
  department: String,
  position: { type: mongoose.Schema.Types.ObjectId, ref: "Position" },
  votes: { type: Number, default: 0 },
});

module.exports = mongoose.model("Candidate", candidateSchema);
