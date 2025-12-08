const Vote = require("../models/Vote");
const Candidate = require("../models/Candidate");

// Cast a vote
exports.castVote = async (req, res) => {
  try {
    console.log("Vote request body:", req.body);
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

exports.castMultipleVotes = async (req, res) => {
  try {
    console.log("Multiple Vote Request Body:", req.body);

    const { userId, votes } = req.body;

    if (!votes || !Array.isArray(votes) || votes.length === 0) {
      return res.json({ success: false, message: "No votes provided" });
    }

    // Prevent double voting
    const existingVote = await Vote.findOne({ userId });
    if (existingVote) {
      return res.json({ success: false, message: "Already voted" });
    }

    // Save each vote
    const voteDocs = [];

    for (const v of votes) {
      const newVote = await Vote.create({
        userId,
        candidateId: v.candidateId,
      });

      voteDocs.push(newVote);

      await Candidate.findByIdAndUpdate(v.candidateId, {
        $inc: { votes: 1 },
      });
    }

    res.json({ success: true, votes: voteDocs });

  } catch (error) {
    console.error("Multiple vote error:", error);
    res.status(500).json({ success: false, message: "Server error" });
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
