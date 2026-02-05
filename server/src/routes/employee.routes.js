const express = require("express");
const router = express.Router();
const employeeController = require("../controllers/employee.controller");
const { authenticate, authorize } = require("../middlewares/auth");

router.get("/", authenticate, employeeController.getAll);
router.get("/:id", authenticate, employeeController.getById);
router.post(
  "/",
  authenticate,
  authorize(["ADMIN", "MANAGER"]),
  employeeController.create,
);
router.put(
  "/:id",
  authenticate,
  authorize(["ADMIN", "MANAGER"]),
  employeeController.update,
);
router.delete(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  employeeController.delete,
);

module.exports = router;
