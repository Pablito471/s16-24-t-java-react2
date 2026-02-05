const express = require("express");
const router = express.Router();
const workoutSessionController = require("../controllers/workoutSession.controller");
const { authenticate, authorize } = require("../middlewares/auth");

router.get("/", authenticate, workoutSessionController.getAll);
router.get("/:id", authenticate, workoutSessionController.getById);
router.get(
  "/complex/:complexId",
  authenticate,
  workoutSessionController.getByComplex,
);
router.post(
  "/",
  authenticate,
  authorize(["ADMIN", "MANAGER"]),
  workoutSessionController.create,
);
router.put(
  "/:id",
  authenticate,
  authorize(["ADMIN", "MANAGER"]),
  workoutSessionController.update,
);
router.delete(
  "/:id",
  authenticate,
  authorize(["ADMIN", "MANAGER"]),
  workoutSessionController.delete,
);

module.exports = router;
