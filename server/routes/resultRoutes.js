const express = require("express");
const router  = express.Router();
const {
  declareResult,
  getResultByEvent,
  updateResult,
  getMyResults,
} = require("../controllers/resultController");
const { protect }    = require("../middlewares/authMiddleware");
const { isOrganizer, isAdminOrOrganizer } = require("../middlewares/roleMiddleware");

router.post("/",                    protect, isAdminOrOrganizer, declareResult);
router.get( "/my",                  protect, getMyResults);
router.get( "/event/:eventId",      getResultByEvent);   // public
router.put( "/:id",                 protect, isAdminOrOrganizer, updateResult);

module.exports = router;