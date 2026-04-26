/**
 * Run this script ONCE to create the first admin user.
 * Usage: node seeder.js
 */
const dotenv=require("dotenv");
require("dotenv").config();
const mongoose = require("mongoose");




console.log("ENV CHECK:", process.env.MONGO_URI);
const User     = require("./models/User");
const connectDB = require("./config/db");

const seedAdmin = async () => {
  await connectDB();

  const existingAdmin = await User.findOne({ role: "admin" });
  if (existingAdmin) {
    console.log("⚠️  Admin already exists:", existingAdmin.email);
    process.exit(0);
  }

  const admin = await User.create({
    name: "CampusConnect Admin",
    email: "admin@campusconnect.in",
    password: "Admin@123",    // Change this immediately after first login!
    role: "admin",
    isActive: true,
  });

  console.log("✅ Admin created successfully!");
  console.log("   Email   :", admin.email);
  console.log("   Password: Admin@123  ← CHANGE THIS IMMEDIATELY");
  process.exit(0);
};

seedAdmin().catch((err) => {
  console.error("❌ Seeder failed:", err.message);
  process.exit(1);
});
