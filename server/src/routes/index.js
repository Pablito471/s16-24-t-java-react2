const express = require("express");
const router = express.Router();

// Import routes
const authRoutes = require("./auth.routes");
const userRoutes = require("./user.routes");
const employeeRoutes = require("./employee.routes");
const customerRoutes = require("./customer.routes");
const complexRoutes = require("./complex.routes");
const membershipRoutes = require("./membership.routes");
const attendanceRoutes = require("./attendance.routes");
const workoutSessionRoutes = require("./workoutSession.routes");

// Use routes
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/employees", employeeRoutes);
router.use("/customers", customerRoutes);
router.use("/complexes", complexRoutes);
router.use("/memberships", membershipRoutes);
router.use("/attendances", attendanceRoutes);
router.use("/workout-sessions", workoutSessionRoutes);

module.exports = router;
