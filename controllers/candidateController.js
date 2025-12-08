const Candidate = require("../models/Candidate");

// Add candidate
exports.addCandidate = async (req, res) => {
  try {
    const { name, department, positionId } = req.body;

    const candidate = await Candidate.create({
      name,
      department,
      position: positionId,
    });

    res.json({ success: true, candidate });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};


// List all candidates
exports.listCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find().populate("position");
    res.json({ success: true, candidates });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};


// Clear all candidates
exports.clearCandidates = async (req, res) => {
  try {
    await Candidate.deleteMany();
    res.json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};
