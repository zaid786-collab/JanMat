import express from "express";

import { createElection , getAllElections, getElectionById, updateElectionStatus, getElectionsByConstituency} from "../controllers/electionController.js";

const router = express.Router();

router.post("/",createElection);
router.get("/",getAllElections);
router.get("/:id",getElectionById);
router.patch("/:id",updateElectionStatus);
router.get("/constituency/:constituencyId", getElectionsByConstituency);

export default router;