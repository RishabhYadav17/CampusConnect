const crypto = require("crypto");
const getRazorpay = require("../config/razorpay");
const Payment = require("../models/Payment");
const Registration = require("../models/Registration");
const Event = require("../models/Event");
const { sendEmail } = require("../utils/sendEmail");
const { paymentReceiptEmail, registrationConfirmationEmail } = require("../utils/emailTemplates");

// ── Create Razorpay Order ─────────────────────────────────────────────────────
// POST /api/payments/create-order
const createOrder = async (req, res) => {
  try {
    const { registrationId } = req.body;
    if (!registrationId) {
      return res.status(400).json({ success: false, message: "registrationId is required." });
    }

    const registration = await Registration.findById(registrationId).populate("event");
    if (!registration) return res.status(404).json({ success: false, message: "Registration not found." });

    if (registration.registeredBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Not authorized." });
    }
    if (registration.paymentStatus === "completed") {
      return res.status(400).json({ success: false, message: "Payment already completed." });
    }

    const event = registration.event;
    if (event.isFree || event.registrationFee === 0) {
      return res.status(400).json({ success: false, message: "This event is free. No payment needed." });
    }

    const amountInPaise = event.registrationFee * 100; // Razorpay expects paise
    const receiptId = `CC-RCP-${Date.now()}-${req.user._id.toString().slice(-4)}`;

    const rzp = getRazorpay();
    const razorpayOrder = await rzp.orders.create({
      amount: amountInPaise,
      currency: "INR",
      receipt: receiptId,
      notes: {
        registrationId: registration._id.toString(),
        eventTitle: event.title,
        userName: req.user.name,
        userEmail: req.user.email,
      },
    });

    // Save payment record
    const payment = await Payment.create({
      registration: registration._id,
      event: event._id,
      paidBy: req.user._id,
      razorpayOrderId: razorpayOrder.id,
      amount: amountInPaise,
      amountInRupees: event.registrationFee,
      currency: "INR",
      receiptId,
      status: "created",
      notes: razorpayOrder.notes,
    });

    // Link payment to registration
    await Registration.findByIdAndUpdate(registrationId, { paymentId: payment._id });

    res.status(201).json({
      success: true,
      message: "Razorpay order created.",
      order: {
        id: razorpayOrder.id,
        orderId: razorpayOrder.id, // For frontend compatibility
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        receipt: razorpayOrder.receipt,
      },
      payment: { _id: payment._id },
      // These are sent to frontend for Razorpay checkout
      keyId: process.env.RAZORPAY_KEY_ID,
      prefill: {
        name: req.user.name,
        email: req.user.email,
        contact: req.user.phone || "",
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Verify Payment (Webhook / Frontend callback) ──────────────────────────────
// POST /api/payments/verify
const verifyPayment = async (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ success: false, message: "All Razorpay fields are required for verification." });
    }

    // Verify signature
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: "Payment verification failed. Invalid signature." });
    }

    const rzp = getRazorpay();
    const rzpPayment = await rzp.payments.fetch(razorpay_payment_id);

    // Update our Payment record
    const payment = await Payment.findOneAndUpdate(
      { razorpayOrderId: razorpay_order_id },
      {
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        status: "paid",
        paymentMethod: rzpPayment.method || null,
      },
      { new: true }
    ).populate("event", "title category venue startDate");

    if (!payment) {
      return res.status(404).json({ success: false, message: "Payment record not found." });
    }

    // Confirm registration
    const registration = await Registration.findByIdAndUpdate(
      payment.registration,
      { paymentStatus: "completed", status: "confirmed" },
      { new: true }
    );

    // Increment participant count in the event
    const incrementBy = registration.registrationType === "team" ? registration.teamMembers.length : 1;
    await Event.findByIdAndUpdate(payment.event._id, {
      $inc: { currentParticipants: incrementBy },
    });

    // Send confirmation email
    sendEmail({
      to: req.user.email,
      subject: `Payment Successful — ${payment.event.title}`,
      html: paymentReceiptEmail(req.user.name, payment.event, payment.amountInRupees, razorpay_payment_id),
    });

    // Also send ticket confirmation
    sendEmail({
      to: req.user.email,
      subject: `Registration Confirmed — ${payment.event.title}`,
      html: registrationConfirmationEmail(
        req.user.name,
        payment.event,
        registration.ticketId,
        registration.registrationType,
        registration.teamName
      ),
    });

    res.status(200).json({
      success: true,
      message: "Payment verified. Registration confirmed!",
      payment,
      ticketId: registration.ticketId,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Get My Payments ───────────────────────────────────────────────────────────
// GET /api/payments/my
const getMyPayments = async (req, res) => {
  try {
    const { page = 1, limit = 10 } = req.query;
    const skip  = (parseInt(page) - 1) * parseInt(limit);
    const total = await Payment.countDocuments({ paidBy: req.user._id });

    const payments = await Payment.find({ paidBy: req.user._id })
      .populate("event", "title category venue startDate banner")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({ success: true, total, page: parseInt(page), payments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Get All Payments for an Event (Organizer) ─────────────────────────────────
// GET /api/payments/event/:eventId
const getEventPayments = async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) return res.status(404).json({ success: false, message: "Event not found." });

    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized." });
    }

    const payments = await Payment.find({ event: req.params.eventId })
      .populate("paidBy", "name email phone")
      .sort({ createdAt: -1 });

    const totalCollected = payments
      .filter((p) => p.status === "paid")
      .reduce((sum, p) => sum + p.amountInRupees, 0);

    res.status(200).json({ success: true, totalCollected, count: payments.length, payments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Refund Payment (Admin / Organizer) ───────────────────────────────────────
// POST /api/payments/:id/refund
const refundPayment = async (req, res) => {
  try {
    const { reason } = req.body;
    const payment = await Payment.findById(req.params.id);
    if (!payment) return res.status(404).json({ success: false, message: "Payment not found." });

    if (payment.status !== "paid") {
      return res.status(400).json({ success: false, message: "Only completed payments can be refunded." });
    }

    // Initiate refund via Razorpay
    const rzp = getRazorpay();
    const refund = await rzp.payments.refund(payment.razorpayPaymentId, {
      amount: payment.amount, // full refund in paise
      notes: { reason: reason || "Cancelled by admin/organizer" },
    });

    payment.status = "refunded";
    payment.refundId = refund.id;
    payment.refundAmount = refund.amount / 100;
    payment.refundReason = reason || "Cancelled";
    payment.refundedAt = new Date();
    await payment.save();

    // Update registration status
    await Registration.findByIdAndUpdate(payment.registration, {
      paymentStatus: "refunded",
      status: "cancelled",
    });

    res.status(200).json({ success: true, message: "Refund initiated successfully.", refundId: refund.id });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createOrder,
  verifyPayment,
  getMyPayments,
  getEventPayments,
  refundPayment,
};