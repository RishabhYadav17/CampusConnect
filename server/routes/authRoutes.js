const express = require("express");
const router  = express.Router();
const {
  registerUser,
  registerOrganizer,
  loginUser,
  getMyProfile,
  updateMyProfile,
  changePassword,
} = require("../controllers/authController");
const { protect } = require("../middlewares/authMiddleware");
const { handleAvatarUpload } = require("../middlewares/uploadMiddleware");

// Public
router.post("/register",            registerUser);
router.post("/register-organizer",  registerOrganizer);
router.post("/login",               loginUser);

// Protected
router.get( "/me",              protect, getMyProfile);
router.put( "/me",              protect, handleAvatarUpload, updateMyProfile);
router.put( "/change-password", protect, changePassword);

module.exports = router;