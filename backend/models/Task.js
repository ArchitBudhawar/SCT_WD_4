const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    list: { type: mongoose.Schema.Types.ObjectId, ref: "List", required: true },
    title: { type: String, required: true, trim: true },
    notes: { type: String, default: "" },
    dueDate: { type: Date, default: null }, // combined date + time
    completed: { type: Boolean, default: false },
    priority: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);
