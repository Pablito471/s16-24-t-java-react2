const express = require("express");
const router = express.Router();
const attendanceController = require("../controllers/attendance.controller");
const { authenticate } = require("../middlewares/auth");

router.get("/", authenticate, attendanceController.getAll);
router.get("/:id", authenticate, attendanceController.getById);
router.get(
  "/customer/:customerId",
  authenticate,
  attendanceController.getByCustomer,
);
router.get(
  "/complex/:complexId",
  authenticate,
  attendanceController.getByComplex,
);
router.post("/", authenticate, attendanceController.create);
router.delete("/:id", authenticate, attendanceController.delete);

module.exports = router;
