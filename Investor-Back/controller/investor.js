const Investor = require("../models/investor");



// Helper to format ID like M00001
const generateCustomId = async () => {
  const lastInvestor = await Investor.findOne({ customId: { $exists: true } })
    .sort({ createdAt: -1 }) // newest investor first
    .select("customId");

  let newNumber = 1;
  if (lastInvestor && lastInvestor.customId) {
    const lastNumber = parseInt(lastInvestor.customId.replace("IN", ""));
    newNumber = lastNumber + 1;
  }

  return `IN${newNumber.toString().padStart(5, "0")}`;
};


//  Get all investors
const getAllInvestors = async (req, res) => {
  try {
    const investors = await Investor.find();
    res.status(200).json(investors);
  } catch (error) {
    console.error("Error fetching investors:", error);
    res.status(500).json({ message: "Server error fetching investors" });
  }
};

//  Get a single investor by ID
const getInvestorById = async (req, res) => {
  try {
    const { id } = req.params;
    const investor = await Investor.findById(id);

    if (!investor) {
      return res.status(404).json({ message: "Investor not found" });
    }

    res.status(200).json(investor);
  } catch (error) {
    console.error("Error fetching investor:", error);
    res.status(500).json({ message: "Server error fetching investor" });
  }
};

// ✅ Update investor by ID
const updateInvestor = async (req, res) => {
  try {
    const { id } = req.params;
    const {name, email, phone,address,description} = req.body;

    const updatedInvestor = await Investor.findByIdAndUpdate(id,{ name, email, phone,address,description} ,
      { new: true, // returns updated document
        runValidators: true, // applies schema validations
      });

    if (!updatedInvestor) {
      return res.status(404).json({ message: "Investor not found" });
    }

    res.status(200).json({investor:updatedInvestor});
  } catch (error) {
    console.error("Error updating investor:", error);
    res.status(500).json({ message: "Server error updating investor" });
  }
};

/*********Delete Investor */
const deleteInvestor=async (req, res) => {
  try {
   
    const deleted = await Investor.findByIdAndDelete(req.params.id);
    if (!deleted) {
       
      return res.status(404).json({ message: "Investor not found" });
    }
    res.status(200).json({ message: "Investor deleted successfully" });
  } catch (error) {
   
    res.status(400).json({ message: "Invalid project ID", error });
  }
}

/*********Add New Investor */
const addInvestor = async(req,res)=>{
    try{
        const { name, email, phone,address,description}=req.body;
        if(!name){
            return res.status(400).json({message:"Investor is required"});
        }
        const customId =await generateCustomId();
        const newInvestor = await Investor.create({customId,name, email, phone,address,description});  

    res.json({ message: "✅ Investor added successfully", investor:newInvestor });
        }catch(err){
            console.error("Error adding Investor:",err);
            res.status(500).json({message:"Server Error",error:err.message});
        }
    
    }

module.exports={getAllInvestors,getInvestorById,updateInvestor,deleteInvestor,addInvestor}

// const Investor = require("../models/Investor");

// // Helper to format ID like IN00001
// const generateCustomId = async () => {
//   const lastInvestor = await Investor.findOne({ customId: { $exists: true } })
//     .sort({ createdAt: -1 })
//     .select("customId");

//   let newNumber = 1;
//   if (lastInvestor && lastInvestor.customId) {
//     const lastNumber = parseInt(lastInvestor.customId.replace("IN", ""));
//     newNumber = lastNumber + 1;
//   }
//   return `IN${newNumber.toString().padStart(5, "0")}`;
// };

// // --- Get all investors ---
// const getAllInvestors = async (req, res) => {
//   try {
//     const investors = await Investor.find();
//     res.status(200).json(investors);
//   } catch (error) {
//     console.error("Error fetching investors:", error);
//     res.status(500).json({ message: "Server error fetching investors" });
//   }
// };

// // --- Get a single investor by ID ---
// const getInvestorById = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const investor = await Investor.findById(id);
//     if (!investor) {
//       return res.status(404).json({ message: "Investor not found" });
//     }
//     res.status(200).json(investor);
//   } catch (error) {
//     console.error("Error fetching investor:", error);
//     res.status(500).json({ message: "Server error fetching investor" });
//   }
// };

// // ✅ FIX: Update function includes fatherName and aadhaarNo
// const updateInvestor = async (req, res) => {
//   try {
//     const { id } = req.params;
//     const { name, email, phone, address, description, fatherName, aadhaarNo } = req.body;

//     const updatedInvestor = await Investor.findByIdAndUpdate(
//       id,
//       { name, email, phone, address, description, fatherName, aadhaarNo }, 
//       { new: true, runValidators: true }
//     );

//     if (!updatedInvestor) {
//       return res.status(404).json({ message: "Investor not found" });
//     }

//     res.status(200).json({ investor: updatedInvestor });
//   } catch (error) {
//     console.error("Error updating investor:", error);
//     res.status(500).json({ message: "Server error updating investor" });
//   }
// };

// // --- Delete Investor ---
// const deleteInvestor = async (req, res) => {
//   try {
//     const deleted = await Investor.findByIdAndDelete(req.params.id);
//     if (!deleted) {
//       return res.status(404).json({ message: "Investor not found" });
//     }
//     res.status(200).json({ message: "Investor deleted successfully" });
//   } catch (error) {
//     res.status(400).json({ message: "Invalid ID", error });
//   }
// };

// // ✅ FIX: Add function includes fatherName and aadhaarNo
// const addInvestor = async (req, res) => {
//   try {
//     const { name, email, phone, address, description, fatherName, aadhaarNo } = req.body;

//     if (!name) {
//       return res.status(400).json({ message: "Investor name is required" });
//     }

//     const customId = await generateCustomId();

//     const newInvestor = await Investor.create({
//       customId,
//       name,
//       email,
//       phone,
//       address,
//       description,
//       fatherName, 
//       aadhaarNo
//     });

//     res.json({ message: "✅ Investor added successfully", investor: newInvestor });
//   } catch (err) {
//     console.error("Error adding Investor:", err);
//     res.status(500).json({ message: "Server Error", error: err.message });
//   }
// };

// // ✅ FINAL EXPORT: Ensure ALL functions are here to prevent crashes
// module.exports = {
//     getAllInvestors,
//     getInvestorById,
//     updateInvestor,
//     deleteInvestor,
//     addInvestor
// };
// const mongoose = require("mongoose");

// const individualSummarySchema = mongoose.Schema({
//     customId: {
//         type: String,
//         unique: true, // Prevents duplicate custom IDs
//         index: true
//     },
//     yearSummaryId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Summary",
//         required: true,
//     },
//     investorId: {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Investor",
//         required: true,
//     },
//     investId: { type: String },
//     date: { type: Date },
//     amount: { type: Number, default: 0 },
//     agreementDate: { type: Date },
//     lockinYears: { type: Number }, 
//     maturityDate: { type: Date },
//     shareRatio: { type: Number, default: 0 },
//     currentYearReturns: { type: Number, default: 0 },
//     previousYearDueProfit: { type: Number, default: 0 },
//     consolidatedProfit: { type: Number, default: 0 },
//     returnsOnInvestment: { type: Number, default: 0 },
//     description: { type: String },
//     action: { type: String },
//     paymentStatus: { type: String },

//     // --- NEW: NOMINEE & AGREEMENT DETAILS ---
//     // These fields store the data from your "Nominee Details" form
//     nomineeName: { type: String, default: "" },
//     nomineeRelationship: { type: String, default: "" },
//     nomineeAadhaarNo: { type: String, default: "" },
//     nomineeAddress: { type: String, default: "" },
    
//     // Optional Overrides (Specific to this investment)
//     // If these are filled, they override the global Investor profile
//     address: { type: String, default: "" },
//     fatherName: { type: String, default: "" },
//     aadhaarNo: { type: String, default: "" },
//     // ----------------------------------------
    
//     // --- Reinvested Section ---
//     reinvested: { type: Boolean, default: false },
//     reinvestedAmount: { type: Number, default: 0 },
//     reinvestedDescription: { type: String, default: "" },
//     addToPrincipal: { type: Boolean, default: false },

//     // --- Payment Status Section ---
//     status: { type: Boolean, default: false }, // Paid/Unpaid
//     paidInvestmentAmount: { type: Number, default: 0 },
//     paidInvestmentDate: { type: Date },
//     paidReturnsAmount: { type: Number, default: 0 },
//     paidReturnsDate: { type: Date },
//     deductFromTotal: { type: Boolean, default: true },

//     // --- Visibility ---
//     showOnDashboard: { type: Boolean, default: true }
    
// }, { timestamps: true });

// // Check if model exists first to prevent OverwriteModelError
// module.exports = mongoose.models.IndividualSummary || mongoose.model("IndividualSummary", individualSummarySchema);