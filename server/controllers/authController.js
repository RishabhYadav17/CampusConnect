const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const { sendEmail } = require("../utils/sendEmail");
const { welcomeEmail } = require("../utils/emailTemplates");

// ── Register User ────────────────────────────────────────────────────────────
// POST /api/auth/register
const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required.",
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res
        .status(409)
        .json({ success: false, message: "Email already registered." });
    }

    const user = await User.create({
      name,
      email,
      password,
      phone,
      role: role === "organizer" ? "organizer" : "user",
    });

    // Send welcome email (non-blocking)
    sendEmail({
      to: user.email,
      subject: "Welcome to CampusConnect!",
      html: welcomeEmail(user.name),
    });

    const token = generateToken(user._id, user.role);

    res.status(201).json({
      success: true,
      message: "Registration successful.",
      token,
      user: user.toSafeObject(),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Register as Organizer ────────────────────────────────────────────────────
// POST /api/auth/register-organizer
const registerOrganizer = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      phone,
      collegeName,
      collegeCity,
      collegeWebsite,
    } = req.body;

    if (!name || !email || !password || !collegeName || !collegeCity) {
      return res.status(400).json({
        success: false,
        message:
          "Name, email, password, college name, and college city are required.",
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res
        .status(409)
        .json({ success: false, message: "Email already registered." });
    }

    const user = await User.create({
      name,
      email,
      password,
      phone,
      role,
      organizerStatus: role === "organizer" ? "pending" : null, //deleted hard coded only for organizer role
      collegeName,
      collegeCity,
      collegeWebsite,
    });

    res.status(201).json({
      success: true,
      message: "Organizer registration submitted. Awaiting admin approval.",
      user: user.toSafeObject(),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Login ────────────────────────────────────────────────────────────────────
// POST /api/auth/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res
        .status(400)
        .json({ success: false, message: "Email and password are required." });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select(
      "+password",
    );
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password." });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Invalid email or password." });
    }

    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: "Account deactivated. Contact support.",
      });
    }

    // Block pending/rejected organizers from logging in
    if (user.role === "organizer" && user.organizerStatus === "pending") {
      return res.status(403).json({
        success: false,
        message: "Your organizer account is pending admin approval.",
      });
    }
    if (user.role === "organizer" && user.organizerStatus === "rejected") {
      return res.status(403).json({
        success: false,
        message: "Your organizer application was rejected. Contact support.",
      });
    }

    const token = generateToken(user._id, user.role);

    res.status(200).json({
      success: true,
      message: "Login successful.",
      token,
      user: user.toSafeObject(),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Get My Profile ───────────────────────────────────────────────────────────
// GET /api/auth/me
const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found." });
    }
    res.status(200).json({ success: true, user: user.toSafeObject() });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Update My Profile ────────────────────────────────────────────────────────
// PUT /api/auth/me
const updateMyProfile = async (req, res) => {
  try {
    const { name, phone, collegeName, collegeCity, collegeWebsite } = req.body;
    const updateData = {};

    if (name) updateData.name = name;
    if (phone) updateData.phone = phone;
    if (collegeName) updateData.collegeName = collegeName;
    if (collegeCity) updateData.collegeCity = collegeCity;
    if (collegeWebsite) updateData.collegeWebsite = collegeWebsite;

    // Handle avatar upload (if Cloudinary middleware ran)
    if (req.file && req.file.path) {
      updateData.avatar = req.file.path;
    }

    const user = await User.findByIdAndUpdate(req.user._id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      message: "Profile updated.",
      user: user.toSafeObject(),
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ── Change Password ──────────────────────────────────────────────────────────
// PUT /api/auth/change-password
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;

    if (!currentPassword || !newPassword) {
      return res.status(400).json({
        success: false,
        message: "Current and new password required.",
      });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: "New password must be at least 6 characters.",
      });
    }

    const user = await User.findById(req.user._id).select("+password");
    const isMatch = await user.comparePassword(currentPassword);
    if (!isMatch) {
      return res
        .status(401)
        .json({ success: false, message: "Current password is incorrect." });
    }

    user.password = newPassword;
    await user.save(); // triggers bcrypt pre-save hook

    res
      .status(200)
      .json({ success: true, message: "Password changed successfully." });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  registerUser,
  registerOrganizer,
  loginUser,
  getMyProfile,
  updateMyProfile,
  changePassword,
};
