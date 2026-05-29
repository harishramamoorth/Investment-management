const mongoose = require("mongoose");

const individualReturnSchema = mongoose.Schema({
    customId: {
        type: String,
    },
     investorId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Investor",
        required:true,
    },
    investId:{
        type:String,
    },
    description:{
        type:String,
    },
    date:{
        type:Date,
    },
    amount:{
        type:Number,
    },
    
    
  
},{timestamps:true})

module.exports = mongoose.model("IndividualReturns",individualReturnSchema);