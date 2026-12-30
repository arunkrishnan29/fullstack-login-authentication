const express = require("express");
const authenticateToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

const router = express.Router();

// dashboard: admin, standard, guest
router.get(
  "/dashboard",
  authenticateToken,
  authorizeRoles("admin", "standard", "guest"),
  (req, res) => {
    res.json({ message: `Welcome to the dashboard, ${req.user.username}` });
  }
);

// "about guest user" page: admin + standard
router.get(
  "/guest-info",
  authenticateToken,
  authorizeRoles("admin", "standard"),
  (req, res) => {
    res.json({ message: "Guest users can only see the dashboard page." });
  }
);

// "about standard user" page: admin only
router.get(
  "/standard-info",
  authenticateToken,
  authorizeRoles("admin"),
  (req, res) => {
    res.json({ message: "Standard users can see the dashboard and the guest info page." });
  }
);

module.exports = router;