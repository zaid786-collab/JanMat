import express from "express";

import { createConstituency, getAllConstituencies, getConstituencyById, updateConstituency, updateConstituencyStatus } from "../controllers/constituencyController.js";

const router = express.Router();

router.post("/",createConstituency);
router.get("/", getAllConstituencies);
router.get("/:id",getConstituencyById);
router.put("/:id", updateConstituency);
router.patch("/:id/status",updateConstituencyStatus);

export default router;