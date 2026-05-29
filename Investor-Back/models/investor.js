// const mongoose = require("mongoose");

// const investorSchema = mongoose.Schema({
//     customId: {
//         type: String,
//     },
//     name:{
//         type:String,
//     },
//     description:{
//         type:String,
//     },
   
//     email:{
//         type:String,
//     },
//     phone:{
//         type:String,
//     },
//     address:{
//         type:String,
//     },
  
// },{timestamps:true})

// module.exports = mongoose.model("Investor",investorSchema);
const mongoose = require("mongoose");

const investorSchema = mongoose.Schema({
    customId: { type: String, unique: true },
    name: { type: String, required: true },
    email: { type: String },
    phone: { type: String },
    
    // ✅ CRITICAL FIX: Add these so Profile data saves!
    address: { type: String, default: "" },
    fatherName: { type: String, default: "" },
    
    aadhaarNo: { type: String, default: "" },

    
    description: { type: String }
}, { timestamps: true });

module.exports = mongoose.model("Investor", investorSchema);