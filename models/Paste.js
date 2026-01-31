const mongoose = require("mongoose");

const PasteSchema = new mongoose.Schema({
  content: {
    type: String,
    required: true,
  },
  pasteId: {
    type: String,
    unique: true,
  },
  expiresAt: {
    type: Date,
  },
  maxViews: {
    type: Number,
  },
  views: {
    type: Number,
    default: 0,
  }
}, { timestamps: true });

module.exports = mongoose.model("Paste", PasteSchema);
