import express from "express";
import { createTestVoter } from "../controllers/votingController.js";

const router = express.Router();

router.post("/test-voter", createTestVoter);

export default router;