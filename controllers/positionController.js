const Position = require("../models/Position");

// Add position
exports.addPosition = async (req, res) => {
  try {
    const { name } = req.body;

    const position = await Position.create({ name });
    res.json({ success: true, position });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};

// List positions
exports.listPositions = async (req, res) => {
  try {
    const positions = await Position.find().sort("createdAt");
    res.json({ success: true, positions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};

// Delete all positions
exports.clearPositions = async (req, res) => {
  try {
    await Position.deleteMany();
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false });
  }
};
