import express from "express";
import { createTestVoter, castVote } from "../controllers/votingController.js";

const router = express.Router();

router.post("/test-voter", createTestVoter);
router.post("/cast", castVote);

export default router;