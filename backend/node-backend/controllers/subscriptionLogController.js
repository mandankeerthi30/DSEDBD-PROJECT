const SubscriptionLog = require("../models/SubscriptionLog");

// GET all logs
exports.getAll = async (req, res) => {
  try {
    const data = await SubscriptionLog.find().sort({ timestamp: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET logs by userId
exports.getByUserId = async (req, res) => {
  try {
    const data = await SubscriptionLog.find({ userId: req.params.userId }).sort({
      timestamp: -1,
    });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE log
exports.create = async (req, res) => {
  try {
    const newDoc = new SubscriptionLog(req.body);
    const saved = await newDoc.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE log
exports.remove = async (req, res) => {
  try {
    const deleted = await SubscriptionLog.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
