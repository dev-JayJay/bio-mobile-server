const express = require("express");
const router = express.Router();
const { castVote, getResults, castMultipleVotes } = require("../controllers/voteController");

router.post("/cast", castVote);
router.post("/cast-multiple", castMultipleVotes);
router.get("/results", getResults);

module.exports = router;
