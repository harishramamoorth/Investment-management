const About = require("../models/about");

// Get About Data
exports.getAboutData = async (req, res) => {
  try {
    // We only need one document for the About page, so we find the first one
    let aboutData = await About.findOne();
    
    // If no data exists yet, send an empty object (Frontend will handle defaults)
    if (!aboutData) {
      return res.status(200).json(null);
    }

    res.status(200).json(aboutData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Update About Data
exports.updateAboutData = async (req, res) => {
  try {
    // We use findOneAndUpdate with 'upsert: true'. 
    // This means: Update the existing one, or CREATE it if it doesn't exist.
    const updatedData = await About.findOneAndUpdate(
      {}, // Filter (empty means match the first document found)
      { $set: req.body }, // Update with new data
      { new: true, upsert: true, setDefaultsOnInsert: true } // Options
    );

    res.status(200).json(updatedData);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};