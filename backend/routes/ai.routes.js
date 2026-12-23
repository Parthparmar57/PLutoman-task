import express from "express";

import {
    recommendPriority,
    summarizeTask
} from "../controllers/ai.controller.js";

const router = express.Router();

router.post("/priority", recommendPriority);
router.post("/summary", summarizeTask);

export default router;