const PlanDescription = require("../models/PlanDescription");

// GET all plan descriptions
exports.getAll = async (req, res) => {
  try {
    const data = await PlanDescription.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET single plan description by planId
exports.getByPlanId = async (req, res) => {
  try {
    const data = await PlanDescription.findOne({ planId: req.params.planId });
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE plan description
exports.create = async (req, res) => {
  try {
    const newDoc = new PlanDescription(req.body);
    const saved = await newDoc.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// UPDATE plan description
exports.update = async (req, res) => {
  try {
    const updated = await PlanDescription.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE plan description
exports.remove = async (req, res) => {
  try {
    const deleted = await PlanDescription.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
