const IndividualReturns = require("../models/individualReturns");



// Helper to format ID like M00001
const generateCustomId = async () => {
  const lastIndividualReturn = await IndividualReturns.findOne({ customId: { $exists: true } })
    .sort({ createdAt: -1 }) // newest individualReturns first
    .select("customId");

  let newNumber = 1;``
  if (lastIndividualReturn && lastIndividualReturn.customId) {
    const lastNumber = parseInt(lastIndividualReturn.customId.replace("INDR", ""));
    newNumber = lastNumber + 1;
  }

  return `INDR${newNumber.toString().padStart(5, "0")}`;
};


//  Get all individualReturns
const getAllIndividualReturns = async (req, res) => {
  try {
    const individualReturns = await IndividualReturns.find().populate("investorId","name");
    res.status(200).json(individualReturns);
  } catch (error) {
    console.error("Error fetching individualReturns:", error);
    res.status(500).json({ message: "Server error fetching individualReturns" });
  }
};

//  Get a single individualReturns by ID
const getIndividualReturnById = async (req, res) => {
  try {
    const { id } = req.params;
    const individualReturns = await IndividualReturns.findById(id).populate("investorId","name");;

    if (!individualReturns) {
      return res.status(404).json({ message: "IndividualReturns not found" });
    }

    res.status(200).json(individualReturns);
  } catch (error) {
    console.error("Error fetching individualReturns:", error);
    res.status(500).json({ message: "Server error fetching individualReturns" });
  }
};

// ✅ Update individualReturns by ID
const updateIndividualReturn = async (req, res) => {
  try {
    const { id } = req.params;
    const {investorId, investId, date,amount,description} = req.body;

    const updatedIndividualReturn = await IndividualReturns.findByIdAndUpdate(id,{ investorId, investId, date,amount,description} ,
      { new: true, // returns updated document
        runValidators: true, // applies schema validations
      });

    if (!updatedIndividualReturn) {
      return res.status(404).json({ message: "IndividualReturns not found" });
    }

    res.status(200).json({individualReturns:updatedIndividualReturn});
  } catch (error) {
    console.error("Error updating individualReturns:", error);
    res.status(500).json({ message: "Server error updating individualReturns" });
  }
};

/*********Delete Project */
const deleteIndividualReturn=async (req, res) => {
  try {
   
    const deleted = await IndividualReturns.findByIdAndDelete(req.params.id);
    if (!deleted) {
       
      return res.status(404).json({ message: "IndividualReturns not found" });
    }
    res.status(200).json({ message: "IndividualReturns deleted successfully" });
  } catch (error) {
   
    res.status(400).json({ message: "Invalid project ID", error });
  }
}

/*********Add New IndividualReturns */
const addIndividualReturn = async(req,res)=>{
    try{
        const { investorId, investId, date,amount,description}=req.body;
        if(!name){
            return res.status(400).json({message:"IndividualReturns is required"});
        }
        const customId =await generateCustomId();
        const newIndividualReturn = await IndividualReturns.create({customId,investorId, investId, date,amount,description});  

    res.json({ message: "✅ IndividualReturns added successfully", individualReturns:newIndividualReturn });
        }catch(err){
            console.error("Error adding IndividualReturns:",err);
            

            res.status(500).json({message:"Server Error",error:err.message});
            
        }
    
    }


module.exports={getAllIndividualReturns,getIndividualReturnById,updateIndividualReturn,deleteIndividualReturn,addIndividualReturn}