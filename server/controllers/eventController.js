const Event = require("../models/Event");
const User = require("../models/User");
const { sendBulkEmails } = require("../utils/sendEmail");
const { newEventNotificationEmail } = require("../utils/emailTemplates");

// ── Create Event ─────────────────────────────────────────────────────────────
// POST /api/events
const createEvent = async (req, res) => {
  try {
    const {
      title, description, category, eventType,
      teamSettings, venue, startDate, endDate,
      registrationDeadline, registrationFee, isFree,
      prizes, maxParticipants, rules, eligibility, tags,
    } = req.body;

    // Parse JSON fields if sent as strings (multipart/form-data)
    const parsedVenue       = typeof venue        === "string" ? JSON.parse(venue)        : venue;
    const parsedTeamSettings= typeof teamSettings === "string" ? JSON.parse(teamSettings) : teamSettings;
    const parsedPrizes      = typeof prizes       === "string" ? JSON.parse(prizes)       : prizes;
    const parsedTags        = typeof tags         === "string" ? JSON.parse(tags)         : tags;

    const isFreeBool = isFree === true || isFree === "true";

    const event = await Event.create({
      title,
      description,
      organizer: req.user._id,
      category,
      eventType: eventType || "solo",
      teamSettings: parsedTeamSettings,
      venue: parsedVenue,
      startDate,
      endDate,
      registrationDeadline,
      registrationFee: isFreeBool ? 0 : registrationFee,
      isFree: isFreeBool,
      prizes: parsedPrizes || [],
      maxParticipants,
      rules,
      eligibility,
      tags: parsedTags || [],
      banner: req.file ? req.file.path : null,
      status: "draft",
      approvalStatus: "pending",
    });

    res.status(201).json({
      success: true,
      message: "Event created successfully. Submitted for admin approval.",
      event,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Get All Published & Approved Events (Public) ─────────────────────────────
// GET /api/events
const getAllEvents = async (req, res) => {
  try {
    const {
      category, city, eventType, search,
      page = 1, limit = 10, sortBy = "startDate",
    } = req.query;

    const filter = { status: { $in: ["published", "completed"] }, approvalStatus: "approved" };

    if (category)   filter.category   = category;
    if (city)       filter["venue.city"] = new RegExp(city, "i");
    if (eventType)  filter.eventType  = eventType;
    if (search)     filter.$text      = { $search: search };

    const skip  = (parseInt(page) - 1) * parseInt(limit);
    const total = await Event.countDocuments(filter);

    const events = await Event.find(filter)
      .populate("organizer", "name collegeName collegeCity avatar")
      .sort({ [sortBy]: 1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / parseInt(limit)),
      events,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Get Single Event (Public) ─────────────────────────────────────────────────
// GET /api/events/:id
const getEventById = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
      .populate("organizer", "name collegeName collegeCity avatar collegeWebsite");

    if (!event) {
      return res.status(404).json({ success: false, message: "Event not found." });
    }

    res.status(200).json({ success: true, event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Update Event ─────────────────────────────────────────────────────────────
// PUT /api/events/:id
const updateEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found." });

    // Only the organizer who created it (or admin) can update
    if (
      event.organizer.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ success: false, message: "Not authorized to update this event." });
    }

    // Cannot edit a completed or cancelled event
    if (["completed", "cancelled"].includes(event.status)) {
      return res.status(400).json({ success: false, message: `Cannot edit a ${event.status} event.` });
    }

    const allowedFields = [
      "title", "description", "category", "eventType", "teamSettings",
      "venue", "startDate", "endDate", "registrationDeadline",
      "registrationFee", "isFree", "prizes", "maxParticipants",
      "rules", "eligibility", "tags",
    ];

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        let val = req.body[field];
        if (typeof val === "string") {
          try { val = JSON.parse(val); } catch (_) {}
        }
        event[field] = val;
      }
    });

    if (req.file) event.banner = req.file.path;

    // Re-submit for approval if organizer edits after rejection
    if (req.user.role !== "admin" && event.approvalStatus === "rejected") {
      event.approvalStatus = "pending";
      event.adminNote = null;
    }

    await event.save();
    res.status(200).json({ success: true, message: "Event updated successfully.", event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Delete Event ──────────────────────────────────────────────────────────────
// DELETE /api/events/:id
const deleteEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found." });

    if (
      event.organizer.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ success: false, message: "Not authorized to delete this event." });
    }

    await event.deleteOne();
    res.status(200).json({ success: true, message: "Event deleted successfully." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Publish Event (Organizer) ─────────────────────────────────────────────────
// PUT /api/events/:id/publish
const publishEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ success: false, message: "Event not found." });
    }

    if (event.organizer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Not authorized." });
    }

    if (event.approvalStatus !== "approved") {
      return res.status(400).json({
        success: false,
        message: "Event must be approved before publishing.",
      });
    }

    // ✅ IMPORTANT FIX
    if (event.status === "published") {
      return res.status(400).json({
        success: false,
        message: "Event already published",
      });
    }

    // Update first
    event.status = "published";
    await event.save();

    // Send emails ONCE
    const users = await User.find({ role: "user", isActive: true }).select("email name");

    if (users.length > 0) {
      const emails = users.map((u) => ({
        to: u.email,
        subject: `New Event: ${event.title} 🏆`,
        html: newEventNotificationEmail(u.name, event),
      }));

      sendBulkEmails(emails); // fire and forget to avoid request timeout
      console.log("📧 Email broadcast started");
    }

    res.status(200).json({
      success: true,
      message: "Event published. Users notified.",
      event,
    });

  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
// ── Get My Events (Organizer) ─────────────────────────────────────────────────
// GET /api/events/my-events
const getMyEvents = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const filter = { organizer: req.user._id };
    if (status) filter.status = status;

    const skip  = (parseInt(page) - 1) * parseInt(limit);
    const total = await Event.countDocuments(filter);

    const events = await Event.find(filter)
      .populate({
        path: "registrations",
        populate: { path: "registeredBy", select: "name email avatar" },
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({ success: true, total, page: parseInt(page), events });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Cancel Event ──────────────────────────────────────────────────────────────
// PUT /api/events/:id/cancel
const cancelEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ success: false, message: "Event not found." });

    if (
      event.organizer.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ success: false, message: "Not authorized." });
    }

    event.status = "cancelled";
    await event.save();

    res.status(200).json({ success: true, message: "Event cancelled.", event });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  publishEvent,
  getMyEvents,
  cancelEvent,
};