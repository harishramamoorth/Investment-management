const mongoose = require("mongoose");

const autoReturnSchema = mongoose.Schema({
    investId: { type: String, required: true, index: true },
    investorId: { type: mongoose.Schema.Types.ObjectId, ref: "Investor" },
    yearSummaryId: { type: mongoose.Schema.Types.ObjectId, ref: "Summary" },
    fiscalYear: { type: String },

    amount: { type: Number, default: 0 },
    autoCalculatedReturn: { type: Number, default: 0 },
    shareRatio: { type: Number, default: 0 },
    agreementDate: { type: Date },
    
    maturityDate: { type: Date },
    daysActive: { type: Number, default: 0 },
    totalDays: { type: Number, default: 365 },
    companyProfit: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("AutoReturn", autoReturnSchema);