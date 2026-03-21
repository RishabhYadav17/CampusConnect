const express = require("express");
const router  = express.Router();
const {
  registerForEvent,
  getMyRegistrations,
  getEventRegistrations,
  getRegistrationById,
  cancelRegistration,
  updateRegistrationNotes,
} = require("../controllers/registrationController");
const { protect }        = require("../middlewares/authMiddleware");
const { isAdminOrOrganizer } = require("../middlewares/roleMiddleware");

// All protected
router.post("/",            protect, registerForEvent);
router.get( "/my",          protect, getMyRegistrations);
router.get( "/:id",         protect, getRegistrationById);
router.put( "/:id/cancel",  protect, cancelRegistration);

// Organizer / Admin
router.get( "/event/:eventId",   protect, isAdminOrOrganizer, getEventRegistrations);
router.put( "/:id/notes",        protect, isAdminOrOrganizer, updateRegistrationNotes);

module.exports = router;