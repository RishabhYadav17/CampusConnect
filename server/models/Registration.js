const mongoose = require("mongoose");

const teamMemberSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true, lowercase: true, match: [/^\S+@\S+\.\S+$/, "Invalid email"]},
  phone: { type: String, trim: true },
  rollNumber: { type: String, trim: true },
  college: { type: String, trim: true },
});

const registrationSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    registeredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    registrationType: {
      type: String,
      enum: ["solo", "team"],
      required: true,
    },
    // Solo registration info (uses registeredBy user profile)
    participantInfo: {
      college: { type: String, trim: true },
      rollNumber: { type: String, trim: true },
      phone: { type: String, trim: true },
    },
    // Team registration info
    teamName: {
      type: String,
      trim: true,
      default: null,
    },
    teamMembers: {
      type: [teamMemberSchema],
      default: [],
    },
    // Payment
    paymentStatus: {
      type: String,
      enum: ["pending", "completed", "failed", "refunded"],
      default: "pending",
    },
    paymentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payment",
      default: null,
    },
    // Overall registration status
    status: {
      type: String,
      enum: ["pending", "confirmed", "cancelled", "disqualified"],
      default: "pending",
    },
    // Unique ticket ID for confirmed registration
    ticketId: {
      type: String,
      unique: true,
      sparse: true, // allow undefined (assigned on confirmation)
    },
    checkedIn: {
      type: Boolean,
      default: false,
    },
    notes: {
      type: String, // organizer notes about this registration
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// One user can register once per event
registrationSchema.index({ event: 1, registeredBy: 1 }, { unique: true });
registrationSchema.index({ event: 1, status: 1 });
registrationSchema.index({ registeredBy: 1 });

// Auto-generate ticket ID on confirmation
registrationSchema.pre("save", function (next) {
  if (this.status === "confirmed" && !this.ticketId) {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substring(2, 6).toUpperCase();
    this.ticketId = `CC-${timestamp}-${random}`;
  }
  next();
});

module.exports = mongoose.model("Registration", registrationSchema);