// const IndividualSummary = require("../models/individualSummary");

// // Helper to format ID like INSY00001
// const generateCustomId = async () => {
//   const lastSummary = await IndividualSummary.findOne({ customId: { $exists: true } })
//     .sort({ createdAt: -1 })
//     .select("customId");

//   let newNumber = 1;
//   if (lastSummary && lastSummary.customId) {
//     const lastNumber = parseInt(lastSummary.customId.replace("INSY", ""));
//     newNumber = lastNumber + 1;
//   }
//   return `INSY${newNumber.toString().padStart(5, "0")}`;
// };

// // 1. Get ALL Summaries (The missing function causing your error)
// const getAllSummaries = async (req, res) => {
//   try {
//     const summaries = await IndividualSummary.find()
//       .populate("investorId") // Fetch full investor details
//       .populate("yearSummaryId", "year");
//     res.status(200).json(summaries);
//   } catch (error) {
//     console.error("Error fetching summaries:", error);
//     res.status(500).json({ message: "Server error fetching summaries" });
//   }
// };

// // 2. Get Single Summary by ID
// const getSummaryById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const individualSummary = await IndividualSummary.findById(id)
//       .populate("investorId")
//       .populate("yearSummaryId", "year");

//     if (!individualSummary) {
//       return res.status(404).json({ message: "IndividualSummary not found" });
//     }
//     res.status(200).json(individualSummary);
//   } catch (error) {
//     console.error("Error fetching individualSummary:", error);
//     res.status(500).json({ message: "Server error fetching individualSummary" });
//   }
// };

// // 3. Update Summary (Admin general update)
// const updateSummary = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const updateData = req.body;

//     const updatedSummary = await IndividualSummary.findByIdAndUpdate(
//       id,
//       { $set: updateData },
//       { new: true, runValidators: true }
//     );

//     if (!updatedSummary) {
//       return res.status(404).json({ message: "IndividualSummary not found" });
//     }
//     res.status(200).json({ individualSummary: updatedSummary });
//   } catch (error) {
//     console.error("Error updating individualSummary:", error);
//     res.status(500).json({ message: "Server error updating individualSummary" });
//   }
// };

// // 4. Update Investment Details (Nominee + Address) - Used by Investor Form
// const updateInvestmentDetails = async (req, res) => {
//   try {
//     const { investId } = req.params;
//     const { 
//         nomineeName, 
//         nomineeRelationship, 
//         nomineeAadhaarNo, 
//         nomineeAddress, 
//         address, 
//         fatherName, 
//         aadhaarNo 
//     } = req.body;

//     const updatedInvestment = await IndividualSummary.findOneAndUpdate(
//       { investId: investId },
//       { 
//         $set: { 
//             nomineeName, 
//             nomineeRelationship, 
//             nomineeAadhaarNo, 
//             nomineeAddress, 
//             address, 
//             fatherName, 
//             aadhaarNo 
//         } 
//       },
//       { new: true }
//     );

//     if (!updatedInvestment) {
//       return res.status(404).json({ message: "Investment ID not found" });
//     }
//     res.status(200).json(updatedInvestment);
//   } catch (error) {
//     console.error("Error updating details:", error);
//     res.status(500).json({ message: "Server Error", error: error.message });
//   }
// };

// // 5. Delete Summary
// const deleteSummary = async (req, res) => {
//   try {
//     const deleted = await IndividualSummary.findByIdAndDelete(req.params.id);
//     if (!deleted) {
//       return res.status(404).json({ message: "IndividualSummary not found" });
//     }
//     res.status(200).json({ message: "IndividualSummary deleted successfully" });
//   } catch (error) {
//     res.status(400).json({ message: "Invalid ID", error });
//   }
// };

// // 6. Add New Summary
// const addSummary = async (req, res) => {
//   try {
//     const { investorId, ...rest } = req.body;

//     if (!investorId) {
//       return res.status(400).json({ message: "Investor ID is required" });
//     }

//     const customId = await generateCustomId();

//     const newSummary = await IndividualSummary.create({
//       customId, 
//       investorId, 
//       ...rest
//     });

//     res.status(201).json({ 
//         message: "✅ IndividualSummary added successfully", 
//         individualSummary: newSummary 
//     });
//   } catch (err) {
//     console.error("Error adding IndividualSummary:", err);
//     res.status(500).json({ message: "Server Error", error: err.message });
//   }
// };

// // ✅ FINAL EXPORT: Exports all 6 functions properly
// module.exports = { 
//     getAllSummaries, 
//     getSummaryById, 
//     updateSummary, 
//     deleteSummary, 
//     addSummary, 
//     updateInvestmentDetails 
// };
const IndividualSummary = require("../models/individualSummary");

// Helper to format ID like INSY00001
const generateCustomId = async () => {
  const lastSummary = await IndividualSummary.findOne({ customId: { $exists: true } })
    .sort({ createdAt: -1 })
    .select("customId");

  let newNumber = 1;
  if (lastSummary && lastSummary.customId) {
    const lastNumber = parseInt(lastSummary.customId.replace("INSY", ""));
    newNumber = lastNumber + 1;
  }
  return `INSY${newNumber.toString().padStart(5, "0")}`;
};

// 0. Get All Summaries FOR a specific FY (by yearSummaryId)
const getSummariesByYear = async (req, res) => {
  try {
    const { yearSummaryId } = req.params;
    const summaries = await IndividualSummary.find({ yearSummaryId })
      .populate("investorId", "name customId")
      .populate("yearSummaryId", "year");
    res.status(200).json(summaries);
  } catch (error) {
    console.error("Error fetching summaries by year:", error);
    res.status(500).json({ message: "Server error fetching summaries by year" });
  }
};

// 1. Get ALL Summaries (The missing function causing your error)
const getAllSummaries = async (req, res) => {
  try {
    const summaries = await IndividualSummary.find()
      .populate("investorId") // Fetch full investor details
      .populate("yearSummaryId", "year");
    res.status(200).json(summaries);
  } catch (error) {
    console.error("Error fetching summaries:", error);
    res.status(500).json({ message: "Server error fetching summaries" });
  }
};

// 2. Get Single Summary by ID
const getSummaryById = async (req, res) => {
  try {
    const { id } = req.params;
    const individualSummary = await IndividualSummary.findById(id)
      .populate("investorId")
      .populate("yearSummaryId", "year");

    if (!individualSummary) {
      return res.status(404).json({ message: "IndividualSummary not found" });
    }
    res.status(200).json(individualSummary);
  } catch (error) {
    console.error("Error fetching individualSummary:", error);
    res.status(500).json({ message: "Server error fetching individualSummary" });
  }
};

// 3. Update Summary (Admin general update)
const updateSummary = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    const updatedSummary = await IndividualSummary.findByIdAndUpdate(
      id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!updatedSummary) {
      return res.status(404).json({ message: "IndividualSummary not found" });
    }
    res.status(200).json({ individualSummary: updatedSummary });
  } catch (error) {
    console.error("Error updating individualSummary:", error);
    res.status(500).json({ message: "Server error updating individualSummary" });
  }
};

// 4. Update Investment Details (Nominee + Address) - Used by Investor Form
// const updateInvestmentDetails = async (req, res) => {
//   try {
//     const { investId } = req.params;
//     const {
//       nomineeName,
//       nomineeRelationship,
//       nomineeAadhaarNo,
//       nomineeAddress,
//       address,
//       fatherName,
//       aadhaarNo
//     } = req.body;

//     const updatedInvestment = await IndividualSummary.findOneAndUpdate(
//       { investId: investId },
//       {
//         $set: {
//           nomineeName,
//           nomineeRelationship,
//           nomineeAadhaarNo,
//           nomineeAddress,
//           address,
//           fatherName,
//           aadhaarNo
//         }
//       },
//       { new: true }
//     );

//     if (!updatedInvestment) {
//       return res.status(404).json({ message: "Investment ID not found" });
//     }
//     res.status(200).json(updatedInvestment);
//   } catch (error) {
//     console.error("Error updating details:", error);
//     res.status(500).json({ message: "Server Error", error: error.message });
//   }
// };
// 4. Update Investment Details (Nominee + Address) - Affects ALL IDs for this investor
const updateInvestmentDetails = async (req, res) => {
  try {
    const { investId } = req.params; // This is the ID from the URL
    
    // 1. First, find the specific record to get the investor's Database ID
    const currentRecord = await IndividualSummary.findOne({ investId: investId });
    
    if (!currentRecord) {
      return res.status(404).json({ message: "Investment ID not found" });
    }

    const {
      nomineeName,
      nomineeRelationship,
      nomineeAadhaarNo,
      nomineeAddress,
      address,
      fatherName,
      aadhaarNo
    } = req.body;

    // 2. ✅ CRITICAL CHANGE: Use updateMany instead of findOneAndUpdate
    // This looks for EVERY record with the same investorId and updates them all.
    await IndividualSummary.updateMany(
      { investorId: currentRecord.investorId }, 
      {
        $set: {
          nomineeName,
          nomineeRelationship,
          nomineeAadhaarNo,
          nomineeAddress,
          address,
          
          fatherName,
          aadhaarNo
        }
      }
    );

    // 3. Fetch the updated version of the current record to send back to the frontend
    const updatedResult = await IndividualSummary.findOne({ investId: investId });
    
    res.status(200).json(updatedResult);
  } catch (error) {
    console.error("Error updating details:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
};

// 5. Delete Summary
const deleteSummary = async (req, res) => {
  try {
    const deleted = await IndividualSummary.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "IndividualSummary not found" });
    }
    res.status(200).json({ message: "IndividualSummary deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: "Invalid ID", error });
  }
};

// 6. Add New Summary
const addSummary = async (req, res) => {
  try {
    const { investorId, yearSummaryId, ...rest } = req.body;

    if (!investorId) {
      return res.status(400).json({ message: "Investor ID is required" });
    }

    if (!yearSummaryId || yearSummaryId === "") {
      return res.status(400).json({ message: "Year Summary ID is required and cannot be empty" });
    }

    const customId = await generateCustomId();

    const newSummary = await IndividualSummary.create({
      customId,
      investorId,
      yearSummaryId,
      ...rest
    });

    res.status(201).json({
      message: "✅ IndividualSummary added successfully",
      individualSummary: newSummary
    });
  } catch (err) {
    console.error("Error adding IndividualSummary:", err);
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

// ✅ FINAL EXPORT: Exports all 7 functions properly
module.exports = {
  getAllSummaries,
  getSummariesByYear,
  getSummaryById,
  updateSummary,
  deleteSummary,
  addSummary,
  updateInvestmentDetails
};