const mongoose = require("mongoose");

const voteSchema = new mongoose.Schema({
  userId: String,
  candidateId: { type: mongoose.Schema.Types.ObjectId, ref: "Candidate" },
  votedAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Vote", voteSchema);
