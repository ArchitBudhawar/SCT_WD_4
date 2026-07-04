const express = require("express");
const router = express.Router();
const List = require("../models/List");
const Task = require("../models/Task");

// GET all lists
router.get("/", async (req, res) => {
  try {
    const lists = await List.find().sort({ createdAt: 1 });
    res.json(lists);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// CREATE a list
router.post("/", async (req, res) => {
  try {
    const { name, color } = req.body;
    if (!name) return res.status(400).json({ message: "Name is required" });
    const list = await List.create({ name, color });
    res.status(201).json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE a list (rename / recolor)
router.put("/:id", async (req, res) => {
  try {
    const list = await List.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!list) return res.status(404).json({ message: "List not found" });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE a list (and its tasks)
router.delete("/:id", async (req, res) => {
  try {
    const list = await List.findByIdAndDelete(req.params.id);
    if (!list) return res.status(404).json({ message: "List not found" });
    await Task.deleteMany({ list: req.params.id });
    res.json({ message: "List and its tasks deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
