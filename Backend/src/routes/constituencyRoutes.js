import express from "express";

import { createConstituency, getAllConstituencies, getConstituencyById } from "../controllers/constituencyController.js";

const router = express.Router();

router.post("/",createConstituency);
router.get("/", getAllConstituencies);
router.get("/:id",getConstituencyById);

export default router;