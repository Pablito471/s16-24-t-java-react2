const express = require("express");
const router = express.Router();
const membershipController = require("../controllers/membership.controller");
const { authenticate, authorize } = require("../middlewares/auth");

router.get("/", authenticate, membershipController.getAll);
router.get("/:id", authenticate, membershipController.getById);
router.get(
  "/customer/:customerId",
  authenticate,
  membershipController.getByCustomer,
);
router.post("/", authenticate, membershipController.create);
router.put(
  "/:id",
  authenticate,
  authorize(["ADMIN", "MANAGER"]),
  membershipController.update,
);
router.delete(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  membershipController.delete,
);

module.exports = router;
