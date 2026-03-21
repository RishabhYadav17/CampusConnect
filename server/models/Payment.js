const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema(
  {
    registration: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Registration",
      required: true,
    },
    event: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    paidBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Razorpay fields
    razorpayOrderId: {
      type: String,
      required: true,
      unique: true,
    },
    razorpayPaymentId: {
      type: String,
      default: null, // filled after successful payment
    },
    razorpaySignature: {
      type: String,
      default: null, // filled after verification
    },
    amount: {
      type: Number,
      required: true, // stored in paise (INR × 100)
    },
    amountInRupees: {
      type: Number,
      required: true, // stored in rupees for display
    },
    currency: {
      type: String,
      default: "INR",
    },
    status: {
      type: String,
      enum: ["created", "paid", "failed", "refunded"],
      default: "created",
    },
    paymentMethod: {
      type: String,
      default: null, // "upi", "card", "netbanking", etc.
    },
    // Refund fields
    refundId: {
      type: String,
      default: null,
    },
    refundAmount: {
      type: Number,
      default: null,
    },
    refundReason: {
      type: String,
      default: null,
    },
    refundedAt: {
      type: Date,
      default: null,
    },
    // Receipt
    receiptId: {
      type: String,
      required: true,
      unique: true,
    },
    notes: {
      type: mongoose.Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

paymentSchema.index({ paidBy: 1 });
paymentSchema.index({ event: 1 });
paymentSchema.index({ status: 1 });
paymentSchema.index({ razorpayOrderId: 1 });

module.exports = mongoose.model("Payment", paymentSchema);