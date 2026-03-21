const express = require("express");
const router  = express.Router();
const {
  createOrder,
  verifyPayment,
  getMyPayments,
  getEventPayments,
  refundPayment,
} = require("../controllers/paymentController");
const { protect }           = require("../middlewares/authMiddleware");
const { isAdminOrOrganizer } = require("../middlewares/roleMiddleware");

router.post("/create-order",    protect, createOrder);
router.post("/verify",          protect, verifyPayment);
router.get( "/my",              protect, getMyPayments);
router.get( "/event/:eventId",  protect, isAdminOrOrganizer, getEventPayments);
router.post("/:id/refund",      protect, isAdminOrOrganizer, refundPayment);

module.exports = router;