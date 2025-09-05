const mongoose = require("mongoose");

const templateSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    size: { type: String, enum: ["small", "medium", "large"] },
    category: String,
    theme: {
      type: String,
      enum: ["Modern", "Classic", "Farmhouse", "Cottage", "Mid Century Modern", "Traditional"]
    },
    colorScheme: {
      type: String,
      enum: ["Warm Neutrals", "Coastal Blue", "Blush & Rose", "Rich Terracotta", "Black & White"]
    },
    dimensions: { width: Number, height: Number, depth: Number },
    imagePath: String,
    glbPath: String,
    timesUsed: { type: Number, default: 0 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Template", templateSchema);

