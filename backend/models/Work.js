const mongoose = require("mongoose");

const workSchema = new mongoose.Schema({
  jcb: { type: String, required: true },
  driver: { type: String, required: true },
  date: { type: String, required: true },
  startTime: { type: String, required: true },
  endTime: { type: String, required: true },
  duration: { type: Number, required: true }, // ⏱️ Duration in minutes
});

module.exports = mongoose.model("Work", workSchema);
