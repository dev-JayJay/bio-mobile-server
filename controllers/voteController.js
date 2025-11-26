const Vote = require("../models/Vote");
const Candidate = require("../models/Candidate");

// Cast a vote
exports.castVote = async (req, res) => {
  try {
    const { userId, candidateId } = req.body;

    // Prevent double voting
    const existingVote = await Vote.findOne({ userId });
    if (existingVote) return res.json({ success: false, message: "Already voted" });

    const vote = await Vote.create({ userId, candidateId });

    // Increment candidate votes
    await Candidate.findByIdAndUpdate(candidateId, { $inc: { votes: 1 } });

    res.json({ success: true, vote });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};

// Get all results
exports.getResults = async (req, res) => {
  try {
    const candidates = await Candidate.find();
    res.json({ success: true, candidates });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};
