const mongoose = require("mongoose");

const listSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    color: { type: String, default: "#00E5FF" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("List", listSchema);
