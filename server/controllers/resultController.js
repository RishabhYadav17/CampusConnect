const Result = require("../models/Result");
const Event = require("../models/Event");
const Registration = require("../models/Registration");
const User = require("../models/User");
const { sendBulkEmails } = require("../utils/sendEmail");
const { resultDeclaredEmail } = require("../utils/emailTemplates");

// ── Declare Result (Organizer) ────────────────────────────────────────────────
// POST /api/results
const declareResult = async (req, res) => {
  try {
    const { eventId, entries, summary, mediaLinks } = req.body;

    if (!eventId || !entries || entries.length === 0) {
      return res.status(400).json({ success: false, message: "eventId and entries are required." });
    }

    const event = await Event.findById(eventId);
    if (!event) return res.status(404).json({ success: false, message: "Event not found." });

    if (event.organizer.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized to declare results for this event." });
    }

    if (event.resultDeclared) {
      return res.status(400).json({ success: false, message: "Results already declared for this event." });
    }

    // Parse arrays if sent as strings
    const parsedEntries    = typeof entries    === "string" ? JSON.parse(entries)    : entries;
    const parsedMediaLinks = typeof mediaLinks === "string" ? JSON.parse(mediaLinks) : mediaLinks;

    // Validate each entry has a registration
    for (const entry of parsedEntries) {
      const reg = await Registration.findById(entry.registration);
      if (!reg) {
        return res.status(400).json({
          success: false,
          message: `Registration ${entry.registration} not found.`,
        });
      }
    }

    const result = await Result.create({
      event: eventId,
      declaredBy: req.user._id,
      entries: parsedEntries,
      summary: summary || null,
      mediaLinks: parsedMediaLinks || [],
      isPublished: true,
    });

    // Mark event as result declared and completed
    await Event.findByIdAndUpdate(eventId, { resultDeclared: true, status: "completed" });

    // Notify all confirmed registrants
    const registrations = await Registration.find({ event: eventId, status: "confirmed" })
      .populate("registeredBy", "name email");

    if (registrations.length > 0) {
      const emails = registrations.map((reg) => {
        // Find their position in results (if any)
        const entry = parsedEntries.find(
          (e) => e.registration.toString() === reg._id.toString()
        );
        return {
          to: reg.registeredBy.email,
          subject: `Results Declared — ${event.title} 🏆`,
          html: resultDeclaredEmail(
            reg.registeredBy.name,
            event,
            entry?.position || null,
            entry?.positionLabel || null,
            entry?.reward || null
          ),
        };
      });
      sendBulkEmails(emails); // fire and forget
    }

    await result.populate("event", "title category venue startDate");

    res.status(201).json({
      success: true,
      message: "Results declared successfully. Participants notified.",
      result,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ success: false, message: "Results already declared for this event." });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Get Result by Event ───────────────────────────────────────────────────────
// GET /api/results/event/:eventId
const getResultByEvent = async (req, res) => {
  try {
    const result = await Result.findOne({ event: req.params.eventId, isPublished: true })
      .populate("event", "title category venue startDate banner")
      .populate("declaredBy", "name collegeName")
      .populate({
        path: "entries.registration",
        populate: { path: "registeredBy", select: "name avatar" },
      });

    if (!result) {
      return res.status(404).json({ success: false, message: "Results not yet declared for this event." });
    }

    res.status(200).json({ success: true, result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Update Result (Organizer) ─────────────────────────────────────────────────
// PUT /api/results/:id
const updateResult = async (req, res) => {
  try {
    const result = await Result.findById(req.params.id).populate("event");
    if (!result) return res.status(404).json({ success: false, message: "Result not found." });

    if (result.event.organizer.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Not authorized." });
    }

    const { entries, summary, mediaLinks, isPublished } = req.body;

    if (entries)     result.entries     = typeof entries === "string" ? JSON.parse(entries) : entries;
    if (summary)     result.summary     = summary;
    if (mediaLinks)  result.mediaLinks  = typeof mediaLinks === "string" ? JSON.parse(mediaLinks) : mediaLinks;
    if (isPublished !== undefined) result.isPublished = isPublished;

    await result.save();
    res.status(200).json({ success: true, message: "Result updated.", result });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Get My Results (User — events they participated in) ───────────────────────
// GET /api/results/my
const getMyResults = async (req, res) => {
  try {
    // Get all confirmed registrations for this user
    const registrations = await Registration.find({
      registeredBy: req.user._id,
      status: "confirmed",
    }).select("event _id");

    const eventIds = registrations.map((r) => r.event);

    const results = await Result.find({ event: { $in: eventIds }, isPublished: true })
      .populate("event", "title category venue startDate banner")
      .sort({ declaredAt: -1 });

    res.status(200).json({ success: true, count: results.length, results });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  declareResult,
  getResultByEvent,
  updateResult,
  getMyResults,
};