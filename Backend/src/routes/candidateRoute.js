import express from "express";
import { createCandidate, getCandidatesByElection } from "../controllers/candidateController.js";

const router = express.Router();

router.post("/", createCandidate);
router.get("/election/:electionId", getCandidatesByElection);

export default router;