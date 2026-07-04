const express = require("express");
const router = express.Router();
const Task = require("../models/Task");

// GET tasks, optionally filtered by list
router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.listId) filter.list = req.query.listId;
    const tasks = await Task.find(filter).sort({ completed: 1, dueDate: 1, createdAt: -1 });
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE a task
router.post("/", async (req, res) => {
  try {
    const { list, title, notes, dueDate, priority } = req.body;
    if (!list || !title) {
      return res.status(400).json({ message: "list and title are required" });
    }
    const task = await Task.create({ list, title, notes, dueDate, priority });
    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE a task (edit title/notes/date/priority/list)
router.put("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// TOGGLE completed status
router.patch("/:id/toggle", async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    task.completed = !task.completed;
    await task.save();
    res.json(task);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE a task
router.delete("/:id", async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) return res.status(404).json({ message: "Task not found" });
    res.json({ message: "Task deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
