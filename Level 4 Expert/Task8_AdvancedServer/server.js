// --------------------------------------
// Task 8 – Advanced Server-Side Functionality
// Cognifyz Full Stack Internship
// --------------------------------------

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const bodyParser = require("body-parser");
const NodeCache = require("node-cache");
const path = require("path");

const app = express();
const cache = new NodeCache({ stdTTL: 60 }); // cache expires in 60s

// ===============================
// 🔧 Middleware Setup
// ===============================
app.use(cors());
app.use(morgan("dev"));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));

// Custom middleware to log request time
app.use((req, res, next) => {
  req.requestTime = new Date().toISOString();
  next();
});

// ===============================
// ⚙️ API Endpoints
// ===============================

// 1️⃣ Cached route – heavy computation (simulated)
app.get("/api/heavy", (req, res) => {
  const cached = cache.get("heavyData");
  if (cached) {
    return res.json({ source: "cache", data: cached });
  }

  // Simulate heavy processing (e.g., data aggregation)
  const heavyData = Array.from({ length: 50000 }, (_, i) => i + 1).reduce(
    (a, b) => a + b,
    0
  );

  cache.set("heavyData", heavyData);
  res.json({ source: "server", data: heavyData });
});

// 2️⃣ Background job (simulated email sending)
app.post("/api/sendEmail", async (req, res) => {
  const { to, subject } = req.body;
  res.json({ message: `Email to ${to} queued successfully.` });

  // Run background process after response
  setTimeout(() => {
    console.log(`📧 Email sent to ${to} | Subject: ${subject}`);
  }, 3000);
});

// 3️⃣ Simple info endpoint
app.get("/api/info", (req, res) => {
  res.json({
    app: "Cognifyz Advanced Server Demo",
    requestedAt: req.requestTime,
  });
});

// ===============================
// 🌐 Express v5 Safe Frontend Serve
// ===============================
app.use((req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// ===============================
// ▶️ Start Server
// ===============================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Advanced Server running on port ${PORT}`));
