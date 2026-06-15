const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const planDescriptionRoutes = require("./routes/planDescriptionRoutes");
const planEmbeddingRoutes = require("./routes/planEmbeddingRoutes");
const subscriptionLogRoutes = require("./routes/subscriptionLogRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Connect to MongoDB Atlas
connectDB();

// Health check
app.get("/", (req, res) => res.send("Node.js API Working"));

// Routes
app.use("/api/plan-descriptions", planDescriptionRoutes);
app.use("/api/plan-embeddings", planEmbeddingRoutes);
app.use("/api/subscription-logs", subscriptionLogRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
