const express = require("express");
const router = express.Router();
const AutoReturn = require("../models/autoReturn");

// GET all auto returns
router.get("/", async (req, res) => {
  try {
    const data = await AutoReturn.find();
    res.status(200).json(data);
  } catch (error) {
    console.error("Error fetching auto returns:", error);
    res.status(500).json({ error: "Failed to fetch auto returns" });
  }
});

module.exports = router;