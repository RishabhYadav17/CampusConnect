const express = require("express");
const router  = express.Router();
const {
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
} = require("../controllers/adminController");
const { protect }  = require("../middlewares/authMiddleware");
const { isAdmin }  = require("../middlewares/roleMiddleware");

// All admin routes are protected + admin only
router.use(protect, isAdmin);

router.get("/stats",                      getDashboardStats);

// User management
router.get( "/users",                     getAllUsers);
router.get( "/users/:id",                 getUserById);
router.put( "/users/:id/toggle-status",   toggleUserStatus);

// Organizer management
router.get( "/organizers/pending",        getPendingOrganizers);
router.put( "/organizers/:id/approve",    approveOrganizer);
router.put( "/organizers/:id/reject",     rejectOrganizer);

// Event management
router.get( "/events",                    getAllEventsAdmin);
router.put( "/events/:id/approve",        approveEvent);
router.put( "/events/:id/reject",         rejectEvent);

// Payment reports
router.get( "/payments",                  getPaymentReports);

module.exports = router;