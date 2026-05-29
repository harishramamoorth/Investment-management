const mongoose = require("mongoose");

const individualSummarySchema = mongoose.Schema({
    customId: { type: String, unique: true, index: true },
    yearSummaryId: { type: mongoose.Schema.Types.ObjectId, ref: "Summary", required: true },
    investorId: { type: mongoose.Schema.Types.ObjectId, ref: "Investor", required: true },
    // investId: { type: String },
    investId: { type: String, unique: true },
    // --- Standard Investment Data ---
    date: { type: Date },
    amount: { type: Number, default: 0 },
    
    agreementDate: { type: Date },
    lockinYears: { type: Number }, 
    maturityDate: { type: Date },
    shareRatio: { type: Number, default: 0 },
    currentYearReturns: { type: Number, default: 0 },         // YOUR ORIGINAL MANUAL FIELD
    autoCalculatedReturn: { type: Number, default: 0 },       // NEW FIELD FOR AUTO-CALCULATION
    previousYearDueProfit: { type: Number, default: 0 },
    consolidatedProfit: { type: Number, default: 0 },         // YOUR ORIGINAL CONSOLIDATED MANUAL FIELD
    returnsOnInvestment: { type: Number, default: 0 },
    description: { type: String },
    action: { type: String },
    paymentStatus: { type: String },
    transactionId: { type: String, default: "" },
    accountNumber: { type: String, default: "" },   
    
    // ✅ CRITICAL FIX: Add these so Nominee data saves!
    nomineeName: { type: String, default: "" },
    nomineeRelationship: { type: String, default: "" },
    nomineeAadhaarNo: { type: String, default: "" },
    nomineeAddress: { type: String, default: "" },
    
    // ✅ CRITICAL FIX: Add these for Address Override!
    address: { type: String, default: "" },
    fatherName: { type: String, default: "" },
    aadhaarNo: { type: String, default: "" },
    
    // --- Logic Data ---
    reinvested: { type: Boolean, default: false },
    reinvestedAmount: { type: Number, default: 0 },
    reinvestedDescription: { type: String, default: "" },
    addToPrincipal: { type: Boolean, default: false },
    
    status: { type: Boolean, default: false },
    paidInvestmentAmount: { type: Number, default: 0 },
    paidInvestmentDate: { type: Date },
    paidReturnsAmount: { type: Number, default: 0 },
    paidReturnsDate: { type: Date },
    paidAccountNumber: { type: String, default: "" },
    paidTransactionId: { type: String, default: "" },
    deductFromTotal: { type: Boolean, default: true },
    showOnDashboard: { type: Boolean, default: true }
    
}, { timestamps: true });

module.exports = mongoose.models.IndividualSummary || mongoose.model("IndividualSummary", individualSummarySchema);