const express = require("express");
const router = express.Router();
const { addPosition, listPositions, clearPositions } = require("../controllers/positionController");

router.post("/add", addPosition);
router.get("/list", listPositions);
router.delete("/clear", clearPositions);

module.exports = router;
