const IndividualSummary = require("../models/individualSummary");
const Investor = require("../models/investor");

// 1. Save Nominee Details (Connects via 'investId' like "IS21047")
const saveNomineeDetails = async (req, res) => {
  try {
    const { investId } = req.params; // Gets ID from URL
    console.log(`Updating Nominee for Investment ID: ${investId}`);

    const updatedDoc = await IndividualSummary.findOneAndUpdate(
      { investId: investId }, // 🔍 Search by Custom ID
      { 
        $set: req.body // 💾 Save all fields sent from form
      },
      { new: true } // 🔄 Return the updated data so frontend sees it
    );

    if (!updatedDoc) {
        return res.status(404).json({ message: "Investment ID not found" });
    }

    res.status(200).json(updatedDoc);
  } catch (error) {
    console.error("Error saving nominee:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// 2. Save Investor Profile (Connects via MongoDB '_id')
const saveInvestorProfile = async (req, res) => {
  try {
    const { id } = req.params; // Gets ID from URL
    console.log(`Updating Profile for Investor ID: ${id}`);

    const updatedInvestor = await Investor.findByIdAndUpdate(
      id, // 🔍 Search by MongoDB Object ID
      { 
        $set: req.body 
      },
      { new: true }
    );

    if (!updatedInvestor) {
        return res.status(404).json({ message: "Investor not found" });
    }

    res.status(200).json(updatedInvestor);
  } catch (error) {
    console.error("Error saving profile:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// Add this new function to fetch the data
const getNomineeDetails = async (req, res) => {
  try {
    const { investId } = req.params;
    const doc = await IndividualSummary.findOne({ investId: investId });
    
    if (!doc) {
        return res.status(404).json({ message: "Investment ID not found" });
    }
    
    res.status(200).json(doc);
  } catch (error) {
    console.error("Error fetching nominee:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// UPDATE your exports to include the new function:
module.exports = { saveNomineeDetails, saveInvestorProfile, getNomineeDetails };