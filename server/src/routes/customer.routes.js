const express = require("express");
const router = express.Router();
const customerController = require("../controllers/customer.controller");
const { authenticate, authorize } = require("../middlewares/auth");

router.get("/", authenticate, customerController.getAll);
router.get("/:id", authenticate, customerController.getById);
router.post("/", authenticate, customerController.create);
router.put("/:id", authenticate, customerController.update);
router.delete(
  "/:id",
  authenticate,
  authorize(["ADMIN", "MANAGER"]),
  customerController.delete,
);

module.exports = router;
