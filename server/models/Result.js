const mongoose = require("mongoose");

const resultEntrySchema = new mongoose.Schema({
  position: {
    type: Number,
    required: true, // 1, 2, 3, etc.
  },
  positionLabel: {
    type: String,
    trim: true, // "1st Place", "Winner", "Runner Up"
  },
  registration: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Registration",
    required: true,
  },
  // Denormalized for quick display
  participantName: {
    type: String,
    trim: true,
  },
  teamName: {
    type: String,
    trim: true,
    default: null,
  },
  score: {
    type: String, // flexible: "45 pts", "12.5s", "3-1"
    default: null,
  },
  remarks: {
    type: String,
    trim: true,
    default: null,
  },
  reward: {
    type: String, // "₹10,000 + Gold Medal"
    default: null,
  },
});

const resultSchema = new mongoose.Schema(
  {
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
      unique: true, // one result document per event
    },
    declaredBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    entries: {
      type: [resultEntrySchema],
      required: true,
    },
    summary: {
      type: String, // organizer's summary / description of the event outcome
      maxlength: [2000, "Summary cannot exceed 2000 characters"],
      default: null,
    },
    mediaLinks: [
      {
        label: { type: String, trim: true }, // "Highlight Video", "Photo Gallery"
        url: { type: String, trim: true },
      },
    ],
    isPublished: {
      type: Boolean,
      default: true, // publish immediately on creation
    },
    declaredAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

resultSchema.index({ event: 1 });

module.exports = mongoose.model("Result", resultSchema);