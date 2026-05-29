const mongoose = require("mongoose");

const summarySchema = mongoose.Schema({
    customId: { type: String },
    description: { type: String },
    year: { type: String },
    fyStartDate: { type: Date, required: true },   // ← add this
    fyEndDate: { type: Date, required: true },     // ← add this
    totalInvestment: { type: Number },
    totalIncome: { type: Number },
    totalExpense: { type: Number },
    netProfitBeforeTax: { type: Number },
    incomeTaxPaid: { type: Number },
    netProfitAfterTax: { type: Number, default: 0 },
    turnoverRatio: { type: Number },
    profitPercentage: { type: Number },
}, { timestamps: true });

module.exports = mongoose.model("Summary", summarySchema);