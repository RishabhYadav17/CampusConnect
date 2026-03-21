// Restrict to specific roles
// Usage: authorizeRoles("admin") or authorizeRoles("admin", "organizer")
const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Not authenticated." });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Access denied. Required role: ${roles.join(" or ")}. Your role: ${req.user.role}.`,
      });
    }

    next();
  };
};

// Specific role checkers
const isAdmin = authorizeRoles("admin");

const isOrganizer = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: "Not authenticated." });
  }
  if (req.user.role !== "organizer") {
    return res.status(403).json({ success: false, message: "Access denied. Organizers only." });
  }
  if (req.user.organizerStatus !== "approved") {
    return res.status(403).json({
      success: false,
      message: "Your organizer account is pending admin approval.",
    });
  }
  next();
};

const isAdminOrOrganizer = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ success: false, message: "Not authenticated." });
  }
  if (req.user.role === "admin") return next();
  if (req.user.role === "organizer" && req.user.organizerStatus === "approved") return next();
  return res.status(403).json({ success: false, message: "Access denied." });
};

module.exports = { authorizeRoles, isAdmin, isOrganizer, isAdminOrOrganizer };