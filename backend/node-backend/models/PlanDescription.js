const mongoose = require("mongoose");

const planDescriptionSchema = new mongoose.Schema(
  {
    planId: {
      type: Number,
      required: true,
    },
    planName: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  { timestamps: true, collection: "plan_descriptions" }
);

module.exports = mongoose.model("PlanDescription", planDescriptionSchema);
