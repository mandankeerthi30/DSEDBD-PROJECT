const mongoose = require("mongoose");

const subscriptionLogSchema = new mongoose.Schema(
  {
    userId: {
      type: Number,
      required: true,
    },
    subscriptionId: {
      type: Number,
      required: true,
    },
    action: {
      type: String,
      enum: ["SUBSCRIBED", "RENEWED", "CANCELLED", "PLAN_CHANGED", "EXPIRED"],
      required: true,
    },
    details: {
      type: String,
      default: "",
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  { collection: "subscription_logs" }
);

module.exports = mongoose.model("SubscriptionLog", subscriptionLogSchema);
