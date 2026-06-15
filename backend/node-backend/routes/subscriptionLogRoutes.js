const express = require("express");
const router = express.Router();
const controller = require("../controllers/subscriptionLogController");

router.get("/", controller.getAll);
router.get("/user/:userId", controller.getByUserId);
router.post("/", controller.create);
router.delete("/:id", controller.remove);

module.exports = router;
