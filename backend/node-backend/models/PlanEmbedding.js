const mongoose = require("mongoose");

const planEmbeddingSchema = new mongoose.Schema(
  {
    planId: {
      type: Number,
      required: true,
    },
    planName: {
      type: String,
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    embedding: {
      type: [Number],
      required: true,
    },
  },
  { timestamps: true, collection: "plan_embeddings" }
);

module.exports = mongoose.model("PlanEmbedding", planEmbeddingSchema);
