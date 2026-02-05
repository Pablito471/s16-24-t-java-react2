const express = require("express");
const router = express.Router();
const userController = require("../controllers/user.controller");
const { authenticate, authorize } = require("../middlewares/auth");

router.get(
  "/",
  authenticate,
  authorize(["ADMIN", "MANAGER"]),
  userController.getAll,
);
router.get("/:id", authenticate, userController.getById);
router.put("/:id", authenticate, userController.update);
router.delete(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  userController.delete,
);

module.exports = router;
