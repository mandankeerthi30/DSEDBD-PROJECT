const PlanEmbedding = require("../models/PlanEmbedding");

// GET all embeddings
exports.getAll = async (req, res) => {
  try {
    const data = await PlanEmbedding.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET embedding by planId
exports.getByPlanId = async (req, res) => {
  try {
    const data = await PlanEmbedding.findOne({ planId: req.params.planId });
    if (!data) return res.status(404).json({ message: "Not found" });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE embedding
exports.create = async (req, res) => {
  try {
    const newDoc = new PlanEmbedding(req.body);
    const saved = await newDoc.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// UPDATE embedding
exports.update = async (req, res) => {
  try {
    const updated = await PlanEmbedding.findByIdAndUpdate(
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

// DELETE embedding
exports.remove = async (req, res) => {
  try {
    const deleted = await PlanEmbedding.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Not found" });
    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Cosine similarity search (in-memory) - used by FastAPI gateway for semantic search
exports.search = async (req, res) => {
  try {
    const { embedding, topK } = req.body; // embedding: number[], topK: number

    if (!embedding || !Array.isArray(embedding)) {
      return res.status(400).json({ error: "embedding array is required" });
    }

    const all = await PlanEmbedding.find();

    const cosineSimilarity = (a, b) => {
      let dot = 0, normA = 0, normB = 0;
      for (let i = 0; i < a.length; i++) {
        dot += a[i] * b[i];
        normA += a[i] * a[i];
        normB += b[i] * b[i];
      }
      return dot / (Math.sqrt(normA) * Math.sqrt(normB));
    };

    const scored = all
      .map((doc) => ({
        planId: doc.planId,
        planName: doc.planName,
        text: doc.text,
        score: cosineSimilarity(embedding, doc.embedding),
      }))
      .sort((a, b) => b.score - a.score)
      .slice(0, topK || 5);

    res.json(scored);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
