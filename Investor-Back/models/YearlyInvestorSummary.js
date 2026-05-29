const mongoose = require('mongoose');

const yearlyInvestorSummarySchema = new mongoose.Schema(
  {
    investorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Investor',
      required: true,
      index: true,
    },
    year: {
      type: String,   // e.g. "2024-2025"
      required: true,
    },
    // The nine metrics (matching your frontend card labels)
    totalPrincipalInvested: { type: Number, default: 0 },
    totalGrossReturns: { type: Number, default: 0 },
    portfolioValue: { type: Number, default: 0 },
    principalWithdrawn: { type: Number, default: 0 },
    returnsWithdrawn: { type: Number, default: 0 },
    totalWithdrawn: { type: Number, default: 0 },
    remainingPrincipal: { type: Number, default: 0 },
    remainingReturns: { type: Number, default: 0 },
    netOutstandingBalance: { type: Number, default: 0 },
  },
  { timestamps: true }
);

yearlyInvestorSummarySchema.index({ investorId: 1, year: 1 }, { unique: true });

module.exports = mongoose.model('YearlyInvestorSummary', yearlyInvestorSummarySchema);