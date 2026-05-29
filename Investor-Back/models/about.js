const mongoose = require("mongoose");

const AboutSchema = new mongoose.Schema({
  title: { type: String, default: "About Us" },
  overviewTitle: { type: String, default: "Company Overview" },
  overviewPoints: [{ type: String }], // Array of strings for bullet points
  strategyTitle: { type: String, default: "Future Growth Strategy" },
  strategySubtitle: { type: String, default: "" },
  strategyContent: { type: String, default: "" },
  closingStatement: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.model("About", AboutSchema);