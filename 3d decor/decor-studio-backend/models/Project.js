const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    templateId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Template",
      required: true
    },
    title: {
      type: String,
      default: "Untitled Project"
    },
    category: String,
    size: String,
    theme: String,
    status: {
      type: String,
      enum: ["viewed", "in_progress", "completed"],
      default: "viewed"
    },
    lastAccessed: {
      type: Date,
      default: Date.now
    },
    designData: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Project", projectSchema); 