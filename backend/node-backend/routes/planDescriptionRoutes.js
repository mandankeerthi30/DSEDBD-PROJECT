const express = require("express");
const router = express.Router();
const controller = require("../controllers/planDescriptionController");

router.get("/", controller.getAll);
router.get("/:planId", controller.getByPlanId);
router.post("/", controller.create);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

module.exports = router;
