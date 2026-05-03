const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Event title is required"],
      trim: true,
      maxlength: [150, "Title cannot exceed 150 characters"],
    },
    description: {
      type: String,
      required: [true, "Event description is required"],
      maxlength: [5000, "Description cannot exceed 5000 characters"],
    },
    organizer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    category: {
      type: String,
      required: [true, "Category is required"],
      enum: [
        "cricket",
        "football",
        "basketball",
        "volleyball",
        "badminton",
        "tennis",
        "athletics",
        "swimming",
        "chess",
        "kabaddi",
        "kho-kho",
        "table-tennis",
        "boxing",
        "wrestling",
        "other",
      ],
    },
    eventType: {
      type: String,
      enum: ["solo", "team", "both"],
      required: [true, "Event type is required"],
      default: "solo",
    },
    // Team settings (used when eventType is team or both)
    teamSettings: {
      minMembers: { type: Number, default: 2 },
      maxMembers: { type: Number, default: 11 },
    },
    venue: {
      name: { type: String, required: true, trim: true },
      address: { type: String, trim: true },
      city: { type: String, required: true, trim: true },
      state: { type: String, trim: true },
    },
    startDate: {
      type: Date,
      required: [true, "Start date is required"],
    },
    endDate: {
      type: Date,
      required: [true, "End date is required"],
    },
    registrationDeadline: {
      type: Date,
      required: [true, "Registration deadline is required"],
    },
    registrationFee: {
      type: Number,
      required: [true, "Registration fee is required"],
      min: [0, "Fee cannot be negative"],
      default: 0,
    },
    isFree: {
      type: Boolean,
      default: false,
    },
    prizes: [
      {
        position: { type: String, trim: true }, // "1st", "2nd", "3rd"
        reward: { type: String, trim: true },   // "₹10,000 + Trophy"
      },
    ],
    maxParticipants: {
      type: Number,
      default : 50,
      min: [1, "Must allow at least 1 participant"],
    },
    currentParticipants: {
      type: Number,
      default: 0,
    },
    rules: {
      type: String,
      maxlength: [3000, "Rules cannot exceed 3000 characters"],
    },
    eligibility: {
      type: String,
      maxlength: [500, "Eligibility info cannot exceed 500 characters"],
    },
    banner: {
      type: String, // Cloudinary URL
      default: null,
    },
    status: {
      type: String,
      enum: ["draft", "published", "cancelled", "completed"],
      default: "draft",
    },
    approvalStatus: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    adminNote: {
      type: String, // Admin reason for rejection
      default: null,
    },
    resultDeclared: {
      type: Boolean,
      default: false,
    },
    tags: [{ type: String, trim: true, lowercase: true }],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);
 
// Virtual: registrations (one-to-many relationship)
eventSchema.virtual("registrations", {
  ref: "Registration",
  localField: "_id",
  foreignField: "event",
});

// Virtual: seats remaining
eventSchema.virtual("seatsRemaining").get(function () {
  return this.maxParticipants - this.currentParticipants;
});

// Virtual: is registration open
eventSchema.virtual("isRegistrationOpen").get(function () {
  const now = new Date();
  return (
    this.status === "published" &&
    this.approvalStatus === "approved" &&
    now <= this.registrationDeadline &&
    this.currentParticipants < this.maxParticipants
  );
});

// Indexes for fast querying
eventSchema.index({ category: 1, status: 1, approvalStatus: 1 });
eventSchema.index({ organizer: 1 });
eventSchema.index({ startDate: 1 });
eventSchema.index({ title: "text", description: "text", tags: "text" });

module.exports = mongoose.model("Event", eventSchema);