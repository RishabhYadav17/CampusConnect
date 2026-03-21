const express = require("express");
const router  = express.Router();
const {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  publishEvent,
  getMyEvents,
  cancelEvent,
} = require("../controllers/eventController");
const { protect }                  = require("../middlewares/authMiddleware");
const { isOrganizer, isAdminOrOrganizer } = require("../middlewares/roleMiddleware");
const { handleEventBannerUpload }  = require("../middlewares/uploadMiddleware");

// Public
router.get("/",     getAllEvents);
router.get("/:id",  getEventById);

// Organizer only
router.post("/",         protect, isOrganizer, handleEventBannerUpload, createEvent);
router.get( "/organizer/my-events", protect, isOrganizer, getMyEvents);
router.put( "/:id",      protect, isAdminOrOrganizer, handleEventBannerUpload, updateEvent);
router.delete("/:id",    protect, isAdminOrOrganizer, deleteEvent);
router.put( "/:id/publish", protect, isOrganizer, publishEvent);
router.put( "/:id/cancel",  protect, isAdminOrOrganizer, cancelEvent);

module.exports = router;