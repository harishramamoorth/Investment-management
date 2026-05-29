const Summary = require("../models/summary");


// Helper to format ID like FYR00001
const generateCustomId = async () => {
  const lastSummary = await Summary.findOne({ customId: { $exists: true } })
    .sort({ createdAt: -1 }) // newest summary first
    .select("customId");

  let newNumber = 1;
  if (lastSummary && lastSummary.customId) {
    const lastNumber = parseInt(lastSummary.customId.replace("FYR", ""));
    newNumber = lastNumber + 1;
  }

  return `FYR${newNumber.toString().padStart(5, "0")}`;
};


//  Get all summaries
const getAllSummaries = async (req, res) => {
  try {
    const summaries = await Summary.find();
    res.status(200).json(summaries);
  } catch (error) {
    console.error("Error fetching summaries:", error);
    res.status(500).json({ message: "Server error fetching summaries" });
  }
};

//  Get a single summary by ID
const getSummaryById = async (req, res) => {
  try {
    const { id } = req.params;
    const summary = await Summary.findById(id);

    if (!summary) {
      return res.status(404).json({ message: "Summary not found" });
    }

    res.status(200).json(summary);
  } catch (error) {
    console.error("Error fetching summary:", error);
    res.status(500).json({ message: "Server error fetching summary" });
  }
};

// ✅ Update summary by ID
const updateSummary = async (req, res) => {
  try {
    const { id } = req.params;
    const { year,description, totalInvestment, totalIncome,totalExpense,netProfitBeforeTax,incomeTaxPaid
            ,netProfitAfterTax,turnoverRatio,profitPercentage}=req.body;

    const updatedSummary = await Summary.findByIdAndUpdate(id,{ year,description, totalInvestment, totalIncome,totalExpense,netProfitBeforeTax,incomeTaxPaid
            ,netProfitAfterTax,turnoverRatio,profitPercentage} ,
      { new: true, // returns updated document
        runValidators: true, // applies schema validations
      });

    if (!updatedSummary) {
      return res.status(404).json({ message: "Summary not found" });
    }

    res.status(200).json({summary:updatedSummary});
  } catch (error) {
    console.error("Error updating summary:", error);
    res.status(500).json({ message: "Server error updating summary" });
  }
};

/*********Delete Project */
const deleteSummary=async (req, res) => {
  try {
   
    const deleted = await Summary.findByIdAndDelete(req.params.id);
    if (!deleted) {
       
      return res.status(404).json({ message: "Summary not found" });
    }
    res.status(200).json({ message: "Summary deleted successfully" });
  } catch (error) {
   
    res.status(400).json({ message: "Invalid project ID", error });
  }
}

/*********Add New Summary */
const addSummary = async(req,res)=>{
    try{
        const { year,description, totalInvestment, totalIncome,totalExpense,netProfitBeforeTax,incomeTaxPaid
            ,netProfitAfterTax,turnoverRatio,profitPercentage}=req.body;
        if(!year){
            return res.status(400).json({message:"Summary is required"});
        }
        const customId =await generateCustomId();
        const newSummary = await Summary.create({customId,year,description, totalInvestment, totalIncome,totalExpense,netProfitBeforeTax,incomeTaxPaid
            ,netProfitAfterTax,turnoverRatio,profitPercentage});  

    res.json({ message: "✅ Summary added successfully", summary:newSummary });
        }catch(err){
            console.error("Error adding Summary:",err);
            res.status(500).json({message:"Server Error",error:err.message});
        }
    
    }
   
module.exports={getAllSummaries,getSummaryById,updateSummary,deleteSummary,addSummary}