const YearlyInvestorSummary = require('../models/YearlyInvestorSummary');
const {
  computeAndStoreYearlySummaryForInvestor,
  computeAllInvestorsAllYears,
} = require('../services/yearlyAggregationService');

// ---> NEW: Get ALL summaries for ALL investors <---
exports.getAll = async (req, res) => {
  try {
    const summaries = await YearlyInvestorSummary.find().populate('investorId', 'name');
    res.status(200).json(summaries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get summary for one investor + one year
exports.getYearlySummary = async (req, res) => {
  try {
    const { investorId, year } = req.params;
    const summary = await YearlyInvestorSummary.findOne({ investorId, year }).populate('investorId', 'name');
    if (!summary) {
      return res.status(404).json({ message: 'Summary not found' });
    }
    res.status(200).json(summary);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get all yearly summaries for an investor (all years)
exports.getAllYearlySummaries = async (req, res) => {
  try {
    const { investorId } = req.params;
    const summaries = await YearlyInvestorSummary.find({ investorId })
      .populate('investorId', 'name')
      .sort({ year: -1 });
    res.status(200).json(summaries);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Force recompute summary for a specific investor+year (admin)
exports.recomputeYearlySummary = async (req, res) => {
  try {
    const { investorId, year } = req.params;
    const summary = await computeAndStoreYearlySummaryForInvestor(investorId, year);
    res.status(200).json({ message: 'Recomputed successfully', summary });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Recompute all investors for all years (admin)
exports.recomputeAll = async (req, res) => {
  try {
    await computeAllInvestorsAllYears();
    res.status(200).json({ message: 'All yearly summaries recomputed' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};