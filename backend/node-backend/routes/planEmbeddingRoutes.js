const express = require("express");
const router = express.Router();
const controller = require("../controllers/planEmbeddingController");

router.get("/", controller.getAll);
router.get("/:planId", controller.getByPlanId);
router.post("/", controller.create);
router.post("/search", controller.search);
router.put("/:id", controller.update);
router.delete("/:id", controller.remove);

module.exports = router;
