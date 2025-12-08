const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
require("dotenv").config();

const adminRoutes = require("./routes/admin");
const candidateRoutes = require("./routes/candidate");
const sessionRoutes = require("./routes/session");
const voteRoutes = require("./routes/vote");
const positionRoutes = require("./routes/position");

const app = express();
app.use(cors());
app.use(bodyParser.json());
// Connect to MongoDB Atlas

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Atlas connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// Routes
app.use("/admin", adminRoutes);
app.use("/candidate", candidateRoutes);
app.use("/session", sessionRoutes);
app.use("/vote", voteRoutes);
app.use("/position", positionRoutes);
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to bio voting server",
  });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
