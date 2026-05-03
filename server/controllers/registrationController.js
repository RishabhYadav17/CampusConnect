const Registration = require("../models/Registration");
const Event = require("../models/Event");
const { sendEmail } = require("../utils/sendEmail");
const { registrationCancelledEmail } = require("../utils/emailTemplates");


// ── Register for Event ────────────────────────────────────────────────────────
// POST /api/registrations
const registerForEvent = async (req, res) => {
  try {
    const {
      eventId,
      registrationType,  // "solo" | "team"
      participantInfo,   // { college, rollNumber, phone }
      teamName,
      teamMembers,       // [{ name, email, phone, rollNumber, college }]
    } = req.body;

    if (!eventId || !registrationType) {
      return res.status(400).json({ success: false, message: "eventId and registrationType are required." });
    }

    // Validate event
    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ success: false, message: "Event not found." });

    if (!event.isRegistrationOpen) {
      return res.status(400).json({
        success: false,
        message: "Registrations are closed for this event.",
      });
    }

    // Parse objects if sent as strings
    const parsedParticipantInfo = typeof participantInfo === "string" ? JSON.parse(participantInfo) : participantInfo;
    const parsedTeamMembers     = typeof teamMembers     === "string" ? JSON.parse(teamMembers)     : teamMembers;

    // Check if already registered
    let registration = await Registration.findOne({
      event: eventId,
      registeredBy: req.user._id,
    });

    if (registration && registration.status === "confirmed") {
      return res.status(409).json({
        success: false,
        message: "You have already registered and your spot is confirmed.",
      });
    }

    if (registrationType === "team") {
      if (!["team", "both"].includes(event.eventType)) {
        return res.status(400).json({ success: false, message: "This event does not support team registration." });
      }
      if (!teamName) {
        return res.status(400).json({ success: false, message: "Team name is required for team registration." });
      }
      if (!parsedTeamMembers || !Array.isArray(parsedTeamMembers)) {
        return res.status(400).json({ success: false, message: "Team members are required and must be an array." });
      }
      if (parsedTeamMembers.length < event.teamSettings.minMembers) {
        return res.status(400).json({
          success: false,
          message: `Team must have at least ${event.teamSettings.minMembers} members.`,
        });
      }
      if (parsedTeamMembers.length > event.teamSettings.maxMembers) {
        return res.status(400).json({
          success: false,
          message: `Team cannot exceed ${event.teamSettings.maxMembers} members.`,
        });
      }
      for (let i = 0; i < parsedTeamMembers.length; i++) {
        const m = parsedTeamMembers[i];
        if (!m.name || !m.email || !m.phone || !m.rollNumber || !m.college) {
          return res.status(400).json({
            success: false,
            message: `Member ${i + 1} is missing required fields.`,
          });
        }
      }
    }

    if (registrationType === "solo" && !["solo", "both"].includes(event.eventType)) {
      return res.status(400).json({ success: false, message: "This event does not support solo registration." });
    }

    const incrementBy = registrationType === "team" ? parsedTeamMembers.length : 1;

    if (event.maxParticipants && (event.currentParticipants + incrementBy > event.maxParticipants)) {
      const availableSpots = event.maxParticipants - event.currentParticipants;
      return res.status(400).json({
        success: false,
        message: availableSpots > 0 
          ? `Event only has ${availableSpots} spots left. The team is too large.` 
          : "Event is entirely full.",
      });
    }

    // Step: Create or Update registration
    const registrationData = {
      event: eventId,
      registeredBy: req.user._id,
      registrationType,
      participantInfo: parsedParticipantInfo || {},
      teamName: registrationType === "team" ? teamName : null,
      teamMembers: registrationType === "team" ? parsedTeamMembers : [],
      paymentStatus: event.registrationFee > 0 ? "pending" : "completed",
      status: event.registrationFee > 0 ? "pending" : "confirmed",
    };

    if (registration) {
      // Update existing pending registration
      Object.assign(registration, registrationData);
      await registration.save();
    } else {
      // Create new registration
      registration = await Registration.create(registrationData);
    }

    // Increment participant count ONLY if it's confirmed (free event)
    if (registration.status === "confirmed") {
      await Event.findByIdAndUpdate(eventId, {
        $inc: { currentParticipants: incrementBy },
      });

      // Send confirmation email ONLY for confirmed registrations (free events)
      const populated = await Registration.findById(registration._id).populate("event");
      sendEmail({
        to: req.user.email,
        subject: `Registration Confirmed — ${event.title}`,
        html: require("../utils/emailTemplates").registrationConfirmationEmail(
          req.user.name,
          event,
          registration.ticketId,
          registrationType,
          teamName
        ),
      });
    }

    await registration.populate("event", "title category venue startDate isFree registrationFee");

    const isConfirmed = registration.status === "confirmed";
    res.status(201).json({
      success: true,
      message: isConfirmed 
        ? "Registration confirmed! Check your email for your ticket." 
        : "Registration recorded! Please complete the payment to confirm your spot.",
      registration,
    });
  } catch (error) {
    if (error.code === 11000) {
      if (error.keyPattern && error.keyPattern.event && error.keyPattern.registeredBy) {
        return res.status(409).json({ success: false, message: "You have already registered for this event." });
      } else {
        return res.status(500).json({ success: false, message: "Database unique constraint violation: " + JSON.stringify(error.keyPattern) });
      }
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Get My Registrations (User) ───────────────────────────────────────────────
// GET /api/registrations/my
const getMyRegistrations = async (req, res) => {
  try {
    const { status, page = 1, limit = 10 } = req.query;
    const filter = { registeredBy: req.user._id };
    if (status) filter.status = status;

    const skip  = (parseInt(page) - 1) * parseInt(limit);
    const total = await Registration.countDocuments(filter);

    const registrations = await Registration.find(filter)
      .populate("event", "title category venue startDate endDate banner status resultDeclared")
      .populate("paymentId", "amountInRupees razorpayPaymentId status")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({ success: true, total, page: parseInt(page), registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Get Registrations for an Event (Organizer) ────────────────────────────────
// GET /api/registrations/event/:eventId
const getEventRegistrations = async (req, res) => {
  try {
    const { eventId } = req.params;
    const { status, page = 1, limit = 20 } = req.query;

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ success: false, message: "Event not found." });

    // Only the organizer or admin can view registrations
    if (
      event.organizer.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ success: false, message: "Not authorized." });
    }

    const filter = { event: eventId };
    if (status) filter.status = status;

    const skip  = (parseInt(page) - 1) * parseInt(limit);
    const total = await Registration.countDocuments(filter);

    const registrations = await Registration.find(filter)
      .populate("registeredBy", "name email phone avatar")
      .populate("paymentId", "amountInRupees razorpayPaymentId status")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({ success: true, total, page: parseInt(page), registrations });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Get Single Registration ───────────────────────────────────────────────────
// GET /api/registrations/:id
const getRegistrationById = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id)
      .populate("event", "title category venue startDate endDate banner organizer")
      .populate("registeredBy", "name email phone")
      .populate("paymentId");

    if (!registration) return res.status(404).json({ success: false, message: "Registration not found." });

    // Only the registrant, the organizer of the event, or admin can view
    const isRegistrant = registration.registeredBy._id.toString() === req.user._id.toString();
    const isOrganizer  = registration.event.organizer.toString() === req.user._id.toString();
    const isAdmin      = req.user.role === "admin";

    if (!isRegistrant && !isOrganizer && !isAdmin) {
      return res.status(403).json({ success: false, message: "Not authorized." });
    }

    res.status(200).json({ success: true, registration });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Cancel Registration (User) ────────────────────────────────────────────────
// PUT /api/registrations/:id/cancel
const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id).populate("event");
    if (!registration) return res.status(404).json({ success: false, message: "Registration not found." });

    if (registration.registeredBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Not authorized." });
    }
    if (registration.status === "cancelled") {
      return res.status(400).json({ success: false, message: "Registration already cancelled." });
    }

    // Block cancellation if event has started
    if (new Date() > new Date(registration.event.startDate)) {
      return res.status(400).json({ success: false, message: "Cannot cancel after the event has started." });
    }

    registration.status = "cancelled";
    await registration.save();

    // Decrement seat count accurately
    const decrementBy = registration.registrationType === "team" ? registration.teamMembers.length : 1;
    await Event.findByIdAndUpdate(registration.event._id, { $inc: { currentParticipants: -decrementBy } });

    // Notify user
    sendEmail({
      to: req.user.email,
      subject: `Registration Cancelled — ${registration.event.title}`,
      html: registrationCancelledEmail(req.user.name, registration.event),
    });

    res.status(200).json({ success: true, message: "Registration cancelled successfully.", registration });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Update Registration Notes (Organizer) ─────────────────────────────────────
// PUT /api/registrations/:id/notes
const updateRegistrationNotes = async (req, res) => {
  try {
    const { notes, status } = req.body;
    const registration = await Registration.findById(req.params.id).populate("event");
    if (!registration) return res.status(404).json({ success: false, message: "Registration not found." });

    if (registration.event.organizer.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized." });
    }

    if (notes !== undefined)  registration.notes  = notes;

    if (status !== undefined && status !== registration.status) {
      const oldStatus = registration.status;
      registration.status = status;

      const activeStatuses = ["pending", "confirmed"];
      const inactiveStatuses = ["cancelled", "disqualified"];

      const wasActive = activeStatuses.includes(oldStatus);
      const isNowActive = activeStatuses.includes(status);

      if (wasActive && inactiveStatuses.includes(status)) {
        // Decrement seat count
        const decrementBy = registration.registrationType === "team" ? registration.teamMembers.length : 1;
        await Event.findByIdAndUpdate(registration.event._id, { $inc: { currentParticipants: -decrementBy } });
      } else if (inactiveStatuses.includes(oldStatus) && isNowActive) {
        // Increment seat count
        const incrementBy = registration.registrationType === "team" ? registration.teamMembers.length : 1;
        await Event.findByIdAndUpdate(registration.event._id, { $inc: { currentParticipants: incrementBy } });
      }
    }

    await registration.save();
    res.status(200).json({ success: true, message: "Registration updated.", registration });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  registerForEvent,
  getMyRegistrations,
  getEventRegistrations,
  getRegistrationById,
  cancelRegistration,
  updateRegistrationNotes,
};