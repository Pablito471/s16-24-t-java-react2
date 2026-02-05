const express = require("express");
const router = express.Router();
const complexController = require("../controllers/complex.controller");
const { authenticate, authorize } = require("../middlewares/auth");

router.get("/", authenticate, complexController.getAll);
router.get("/:id", authenticate, complexController.getById);
router.post("/", authenticate, authorize(["ADMIN"]), complexController.create);
router.put(
  "/:id",
  authenticate,
  authorize(["ADMIN", "MANAGER"]),
  complexController.update,
);
router.delete(
  "/:id",
  authenticate,
  authorize(["ADMIN"]),
  complexController.delete,
);

module.exports = router;
