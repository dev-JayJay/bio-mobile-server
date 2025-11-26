const Session = require("../models/Session");

// Create/start voting session
exports.startSession = async (req, res) => {
  try {
    const { name } = req.body;

    // End any existing active session
    await Session.updateMany({ active: true }, { active: false, endedAt: new Date() });

    const session = await Session.create({ name, active: true, startedAt: new Date() });
    res.json({ success: true, session });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};

// End active session
exports.endSession = async (req, res) => {
  try {
    const session = await Session.findOneAndUpdate(
      { active: true },
      { active: false, endedAt: new Date() },
      { new: true }
    );
    res.json({ success: true, session });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};

// Get current session
exports.getActiveSession = async (req, res) => {
  try {
    const session = await Session.findOne({ active: true });
    res.json({ success: true, session });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false });
  }
};
