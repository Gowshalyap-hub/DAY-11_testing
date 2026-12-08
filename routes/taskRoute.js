import express from "express";
import mongoose from "mongoose";
import Task from "../model/task.js";

const router = express.Router();
const taskStatuses = ["Pending", "In Progress", "Completed"];
const taskPriorities = ["Low", "Medium", "High"];

function isValidTaskFields(fields) {
    if (fields.status !== undefined && !taskStatuses.includes(fields.status)) {
        return "Invalid status";
    }

    if (fields.priority !== undefined && !taskPriorities.includes(fields.priority)) {
        return "Invalid priority";
    }

    return null;
}

router.post("/", async (req, res) => {
    const { title, description, status, priority } = req.body;

    if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({ message: "Title is required" });
    }

    const invalidField = isValidTaskFields({ status, priority });
    if (invalidField) {
        return res.status(400).json({ message: invalidField });
    }

    try {
        const task = await Task.create({ title, description, status, priority });
        return res.status(201).json(task);
    } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({ message: error.message });
        }

        console.error("Error creating task:", error);
        return res.status(500).json({ message: "Failed to create task" });
    }
});

router.get("/", async (req, res) => {
    try {
        const filter = {};
        if (req.query.status !== undefined) {
            const status = String(req.query.status);
            if (!taskStatuses.includes(status)) {
                return res.status(400).json({ message: "Invalid status" });
            }
            filter.status = status;
        }

        const tasks = await Task.find(filter);
        return res.status(200).json(tasks);
    } catch (error) {
        console.error("Error fetching tasks:", error);
        return res.status(500).json({ message: "Failed to fetch tasks" });
    }
});

router.get("/:id", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: "Invalid task ID" });
    }

    try {
        const task = await Task.findById(req.params.id);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        return res.status(200).json(task);
    } catch (error) {
        console.error("Error fetching task:", error);
        return res.status(500).json({ message: "Failed to fetch task" });
    }
});

router.put("/:id", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: "Invalid task ID" });
    }

    const updates = {};
    for (const field of ["title", "description", "status", "priority"]) {
        if (req.body[field] !== undefined) {
            updates[field] = req.body[field];
        }
    }

    if (Object.keys(updates).length === 0) {
        return res.status(400).json({ message: "No valid fields provided" });
    }

    if (updates.title !== undefined && (typeof updates.title !== "string" || !updates.title.trim())) {
        return res.status(400).json({ message: "Title is required" });
    }

    const invalidField = isValidTaskFields(updates);
    if (invalidField) {
        return res.status(400).json({ message: invalidField });
    }

    try {
        const task = await Task.findByIdAndUpdate(req.params.id, updates, {
            returnDocument: "after",
            runValidators: true
        });
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        return res.status(200).json(task);
    } catch (error) {
        if (error.name === "ValidationError" || error.name === "CastError") {
            return res.status(400).json({ message: error.message });
        }

        console.error("Error updating task:", error);
        return res.status(500).json({ message: "Failed to update task" });
    }
});

router.delete("/:id", async (req, res) => {
    if (!mongoose.isValidObjectId(req.params.id)) {
        return res.status(400).json({ message: "Invalid task ID" });
    }

    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) {
            return res.status(404).json({ message: "Task not found" });
        }

        return res.status(200).json({ message: "Task deleted successfully" });
    } catch (error) {
        console.error("Error deleting task:", error);
        return res.status(500).json({ message: "Failed to delete task" });
    }
});

export default router;
