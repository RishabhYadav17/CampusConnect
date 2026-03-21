const express = require("express");
const cors    = require("cors");
const morgan  = require("morgan");
require("dotenv").config();

const connectDB          = require("./config/db");
const { errorHandler }   = require("./middlewares/errorHandler");

// Route imports
const authRoutes         = require("./routes/authRoutes");
const eventRoutes        = require("./routes/eventRoutes");
const registrationRoutes = require("./routes/registrationRoutes");
const paymentRoutes      = require("./routes/paymentRoutes");
const resultRoutes       = require("./routes/resultRoutes");
const adminRoutes        = require("./routes/adminRoutes");

// ── Connect to MongoDB Atlas ─────────────────────────────────────────────────
connectDB();

const app = express();

// ── Global Middlewares ───────────────────────────────────────────────────────
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5173",
  credentials: true,
}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

if (process.env.NODE_ENV === "development") {
  app.use(morgan("dev")); // request logging in dev
}

// ── Health Check ─────────────────────────────────────────────────────────────
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "🏆 CampusConnect API is running!",
    version: "1.0.0",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    status: "healthy",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

// ── API Routes ────────────────────────────────────────────────────────────────
app.use("/api/auth",          authRoutes);
app.use("/api/events",        eventRoutes);
app.use("/api/registrations", registrationRoutes);
app.use("/api/payments",      paymentRoutes);
app.use("/api/results",       resultRoutes);
app.use("/api/admin",         adminRoutes);

// ── 404 Handler ───────────────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// ── Global Error Handler ──────────────────────────────────────────────────────
app.use(errorHandler);

// ── Start Server ──────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 CampusConnect server running on port ${PORT}`);
  console.log(`📡 Mode: ${process.env.NODE_ENV || "development"}`);
  console.log(`🌐 URL: http://localhost:${PORT}\n`);
});

module.exports = app;