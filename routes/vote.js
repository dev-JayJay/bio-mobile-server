const express = require("express");
const router = express.Router();
const { castVote, getResults } = require("../controllers/voteController");

router.post("/cast", castVote);
router.get("/results", getResults);

module.exports = router;
