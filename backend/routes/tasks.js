import { Router } from "express";
import { AppDataSource } from "../config/data-source.js";
import { Task } from "../entities/Task.js";

const router = Router();
const taskRepo = AppDataSource.getRepository(Task);

// ✅ Create Task
router.post("/", async (req, res) => {
  try {
    const { title, description, startDate, endDate, assignedTo } = req.body;
    const task = taskRepo.create({
      title,
      description,
      startDate,
      endDate,
      assignedTo,
      status: "todo",
      statusHistory: [{ status: "todo", timestamp: new Date().toISOString() }],
    });
    const savedTask = await taskRepo.save(task);
    res.status(201).json(savedTask);
  } catch (err) {
    res.status(500).json({ error: "Error creating task", details: err.message });
  }
});

// ✅ Get all tasks
router.get("/", async (_req, res) => {
  try {
    const tasks = await taskRepo.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

// ✅ Update task status with history tracking
router.put("/:id/status", async (req, res) => {
  try {
    const { status } = req.body;
    const task = await taskRepo.findOneBy({ id: parseInt(req.params.id) });

    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }

    if (!Array.isArray(task.statusHistory)) {
      task.statusHistory = [];
    }

    // Append new status change with timestamp
    task.statusHistory.push({
      status,
      timestamp: new Date().toISOString(),
    });

    task.status = status;
    await taskRepo.save(task);

    res.json({ message: "Status updated with history", task });
  } catch (err) {
    res.status(500).json({ error: "Failed to update status", details: err.message });
  }
});

// ✅ Delete task
router.delete("/:id", async (req, res) => {
  try {
    const result = await taskRepo.delete(req.params.id);
    if (result.affected === 0) {
      return res.status(404).json({ error: "Task not found" });
    }
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Error deleting task", details: err.message });
  }
});

export default router;
