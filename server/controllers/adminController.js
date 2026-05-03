const User = require("../models/User");
const Event = require("../models/Event");
const Registration = require("../models/Registration");
const Payment = require("../models/Payment");
const { sendEmail } = require("../utils/sendEmail");
const { organizerApprovedEmail, organizerRejectedEmail, eventApprovedEmail, eventRejectedEmail } = require("../utils/emailTemplates");

// ── Dashboard Stats ───────────────────────────────────────────────────────────
// GET /api/admin/stats
const getDashboardStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalOrganizers,
      pendingOrganizers,
      totalEvents,
      publishedEvents,
      pendingEvents,
      totalRegistrations,
      confirmedRegistrations,
      totalRevenue,
    ] = await Promise.all([
      User.countDocuments({ role: "user" }),
      User.countDocuments({ role: "organizer", organizerStatus: "approved" }),
      User.countDocuments({ role: "organizer", organizerStatus: "pending" }),
      Event.countDocuments(),
      Event.countDocuments({ status: "published" }),
      Event.countDocuments({ approvalStatus: "pending" }),
      Registration.countDocuments(),
      Registration.countDocuments({ status: "confirmed" }),
      Payment.aggregate([
        { $match: { status: "paid" } },
        { $group: { _id: null, total: { $sum: "$amountInRupees" } } },
      ]),
    ]);

    res.status(200).json({
      success: true,
      stats: {
        users: { total: totalUsers },
        organizers: { total: totalOrganizers, pending: pendingOrganizers },
        events: { total: totalEvents, published: publishedEvents, pending: pendingEvents },
        registrations: { total: totalRegistrations, confirmed: confirmedRegistrations },
        revenue: { total: totalRevenue[0]?.total || 0 },
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Get All Users ─────────────────────────────────────────────────────────────
// GET /api/admin/users
const getAllUsers = async (req, res) => {
  try {
    const { role, isActive, search, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (role)     filter.role = role;
    if (isActive !== undefined) filter.isActive = isActive === "true";
    if (search)   filter.$or = [
      { name: new RegExp(search, "i") },
      { email: new RegExp(search, "i") },
    ];

    const skip  = (parseInt(page) - 1) * parseInt(limit);
    const total = await User.countDocuments(filter);

    const users = await User.find(filter)
      .select("-password -resetPasswordToken -resetPasswordExpire")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({ success: true, total, page: parseInt(page), users });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Get User by ID ────────────────────────────────────────────────────────────
// GET /api/admin/users/:id
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password -resetPasswordToken -resetPasswordExpire");
    if (!user) return res.status(404).json({ success: false, message: "User not found." });
    res.status(200).json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Toggle User Active/Inactive ───────────────────────────────────────────────
// PUT /api/admin/users/:id/toggle-status
const toggleUserStatus = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found." });
    if (user.role === "admin") return res.status(400).json({ success: false, message: "Cannot deactivate an admin." });

    user.isActive = !user.isActive;
    await user.save();

    res.status(200).json({
      success: true,
      message: `User ${user.isActive ? "activated" : "deactivated"} successfully.`,
      isActive: user.isActive,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Get Pending Organizers ────────────────────────────────────────────────────
// GET /api/admin/organizers/pending
const getPendingOrganizers = async (req, res) => {
  try {
    const organizers = await User.find({ role: "organizer", organizerStatus: "pending" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({ success: true, count: organizers.length, organizers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Approve Organizer ─────────────────────────────────────────────────────────
// PUT /api/admin/organizers/:id/approve
const approveOrganizer = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found." });
    if (user.role !== "organizer") return res.status(400).json({ success: false, message: "User is not an organizer." });

    user.organizerStatus = "approved";
    user.isActive = true;
    await user.save();

    sendEmail({
      to: user.email,
      subject: "Your Organizer Account is Approved! ✅",
      html: organizerApprovedEmail(user.name, user.collegeName),
    });

    res.status(200).json({ success: true, message: "Organizer approved successfully.", user: user.toSafeObject() });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Reject Organizer ──────────────────────────────────────────────────────────
// PUT /api/admin/organizers/:id/reject
const rejectOrganizer = async (req, res) => {
  try {
    const { reason } = req.body;
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ success: false, message: "User not found." });
    if (user.role !== "organizer") return res.status(400).json({ success: false, message: "User is not an organizer." });

    user.organizerStatus = "rejected";
    await user.save();

    sendEmail({
      to: user.email,
      subject: "Organizer Application Update — CampusConnect",
      html: organizerRejectedEmail(user.name, reason),
    });

    res.status(200).json({ success: true, message: "Organizer rejected.", user: user.toSafeObject() });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Get All Events (Admin) ────────────────────────────────────────────────────
// GET /api/admin/events
const getAllEventsAdmin = async (req, res) => {
  try {
    const { approvalStatus, status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (approvalStatus) filter.approvalStatus = approvalStatus;
    if (status)         filter.status         = status;

    const skip  = (parseInt(page) - 1) * parseInt(limit);
    const total = await Event.countDocuments(filter);

    const events = await Event.find(filter)
      .populate("organizer", "name collegeName email")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({ success: true, total, page: parseInt(page), events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Approve Event ─────────────────────────────────────────────────────────────
// PUT /api/admin/events/:id/approve
const approveEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found." });

    event.approvalStatus = "approved";
    event.adminNote = null;
    await event.save();
 
    // Notify organizer (populated in find)
    const populatedEvent = await Event.findById(event._id).populate("organizer");
    sendEmail({
      to: populatedEvent.organizer.email,
      subject: `Event Approved: ${event.title} ✅`,
      html: eventApprovedEmail(populatedEvent.organizer.name, event),
    });
 
    res.status(200).json({ success: true, message: "Event approved. Organizer can now publish it.", event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Reject Event ──────────────────────────────────────────────────────────────
// PUT /api/admin/events/:id/reject
const rejectEvent = async (req, res) => {
  try {
    const { reason } = req.body;
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found." });

    event.approvalStatus = "rejected";
    event.adminNote = reason || "Rejected by admin.";
    await event.save();
 
    // Notify organizer
    const populatedEvent = await Event.findById(event._id).populate("organizer");
    sendEmail({
      to: populatedEvent.organizer.email,
      subject: `Event Review Update: ${event.title}`,
      html: eventRejectedEmail(populatedEvent.organizer.name, event, event.adminNote),
    });
 
    res.status(200).json({ success: true, message: "Event rejected.", event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Payment Reports ───────────────────────────────────────────────────────────
// GET /api/admin/payments
const getPaymentReports = async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query;
    const filter = {};
    if (status) filter.status = status;

    const skip  = (parseInt(page) - 1) * parseInt(limit);
    const total = await Payment.countDocuments(filter);

    const payments = await Payment.find(filter)
      .populate("paidBy", "name email")
      .populate("event", "title category")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Revenue summary
    const revenue = await Payment.aggregate([
      { $match: { status: "paid" } },
      { $group: { _id: null, total: { $sum: "$amountInRupees" }, count: { $sum: 1 } } },
    ]);

    res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      totalRevenue: revenue[0]?.total || 0,
      totalPaidTransactions: revenue[0]?.count || 0,
      payments,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getDashboardStats,
  getAllUsers,
  getUserById,
  toggleUserStatus,
  getPendingOrganizers,
  approveOrganizer,
  rejectOrganizer,
  getAllEventsAdmin,
  approveEvent,
  rejectEvent,
  getPaymentReports,
};