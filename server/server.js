// ===============================================
// Smart Submissions Server
// ===============================================

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const path = require("path");
const connectDB = require("./config/db");
const { protect } = require("./middleware/authMiddleware");
const seedDatabase = require("./seed/autoSeed");

const app = express();

// ===============================================
// Middleware
// ===============================================
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ===============================================
// MongoDB Connection + Optional Seeding
// ===============================================
(async () => {
  try {
    await connectDB();
    console.log("✅ MongoDB connected successfully");

    if (process.env.NODE_ENV !== "production") {
      await seedDatabase();
      console.log("🌱 Sample data seeded successfully");
    }
  } catch (err) {
    console.error("❌ MongoDB connection error:", err.message);
    process.exit(1);
  }
})();

// ===============================================
// Public Routes
// ===============================================
app.use("/api/auth", require("./routes/auth"));
app.get("/api/health", (req, res) =>
  res.json({
    status: "ok",
    environment: process.env.NODE_ENV || "development",
    timestamp: new Date().toISOString(),
  })
);

// ===============================================
// Protected Routes
// ===============================================
app.use("/api/inbox", protect, require("./routes/inbox"));
app.use("/api/positions", protect, require("./routes/positions"));
app.use("/api/resumes", protect, require("./routes/resumes"));
app.use("/api/candidates", protect, require("./routes/candidates"));
app.use("/api/interviews", protect, require("./routes/interviews"));
app.use("/api/onboarding", protect, require("./routes/onboarding"));
app.use("/api/po", protect, require("./routes/po"));
app.use("/api/dashboard", protect, require("./routes/dashboard"));
app.use("/api/profile", protect, require("./routes/profile"));
app.use("/api/submissions", protect, require("./routes/submissions"));
app.use("/api/manager", protect, require("./routes/manager"));

// ===============================================
// 404 Handler
// ===============================================
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// ===============================================
// Global Error Handler
// ===============================================
app.use((err, req, res, next) => {
  console.error("💥 Global Error Handler:", err.message);
  res.status(500).json({
    message: err.message || "Server Error",
    error:
      process.env.NODE_ENV === "development"
        ? err.stack
        : "Internal Server Error",
  });
});

// ===============================================
// Start Server
// ===============================================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀 Smart Submissions Server running on port ${PORT}`)
);
