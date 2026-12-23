import express from "express";

import {
    createTask,
    getAllTasks,
    updateTask,
    deleteTask
} from "../controllers/task.controller.js";

const router = express.Router();

router.post("/", createTask);
router.get("/", getAllTasks);
router.put("/:id", updateTask);// we can use patch instead of put if we want to update only a specific field of the task
router.delete("/:id", deleteTask);

export default router;