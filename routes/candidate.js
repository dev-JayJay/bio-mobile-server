const express = require("express");
const router = express.Router();
const { addCandidate, listCandidates, clearCandidates } = require("../controllers/candidateController");

router.post("/add", addCandidate);
router.get("/list", listCandidates);
router.delete("/clear", clearCandidates);

module.exports = router;
