const Summary = require('../models/summary');
const IndividualSummary = require('../models/individualSummary');

const CUTOFF_YEAR = '2025-2026'; // first year to auto-calculate

async function calculateProfitShareForYear(yearSummaryId) {
  const summary = await Summary.findById(yearSummaryId);
  if (!summary) throw new Error(`Summary ${yearSummaryId} not found`);
  const companyProfit = summary.netProfitAfterTax || 0;
  if (companyProfit <= 0) {
    const investments = await IndividualSummary.find({ yearSummaryId });
    const zeroMap = new Map();
    investments.forEach(inv => zeroMap.set(inv._id.toString(), 0));
    return zeroMap;
  }
  const investments = await IndividualSummary.find({ yearSummaryId });
  if (investments.length === 0) return new Map();
  const fyStart = summary.fyStartDate;
  const fyEnd = summary.fyEndDate;
  if (!fyStart || !fyEnd) throw new Error(`FY dates missing for ${summary.year}`);
  const totalDaysInFY = Math.round((fyEnd - fyStart) / (1000 * 60 * 60 * 24));
  const totalPrincipal = investments.reduce((sum, inv) => sum + (inv.amount || 0), 0);
  if (totalPrincipal === 0) {
    const zeroMap = new Map();
    investments.forEach(inv => zeroMap.set(inv._id.toString(), 0));
    return zeroMap;
  }
  const rawWeights = [];
  const invDetails = [];
  for (const inv of investments) {
    const principal = inv.amount || 0;
    const principalFraction = principal / totalPrincipal;
    const agreementDate = inv.agreementDate || inv.date;
    let activeDays = 0;
    if (agreementDate) {
      const effectiveStart = new Date(Math.max(agreementDate, fyStart));
      const effectiveEnd = inv.maturityDate ? new Date(Math.min(inv.maturityDate, fyEnd)) : fyEnd;
      if (effectiveEnd > effectiveStart) {
        activeDays = Math.ceil((effectiveEnd - effectiveStart) / (1000 * 60 * 60 * 24));
        activeDays = Math.min(activeDays, totalDaysInFY);
      }
    }
    const durationFraction = activeDays / totalDaysInFY;
    const rawWeight = principalFraction * durationFraction;
    rawWeights.push(rawWeight);
    invDetails.push({ id: inv._id.toString(), rawWeight });
  }
  const sumRawWeights = rawWeights.reduce((a, b) => a + b, 0);
  if (sumRawWeights === 0) {
    const zeroMap = new Map();
    investments.forEach(inv => zeroMap.set(inv._id.toString(), 0));
    return zeroMap;
  }
  const profitMap = new Map();
  for (const inv of invDetails) {
    const normalizedWeight = inv.rawWeight / sumRawWeights;
    const yearlyReturn = companyProfit * normalizedWeight;
    profitMap.set(inv.id, yearlyReturn);
  }
  return profitMap;
}

async function autoComputeYear(yearSummaryId, options = { silent: false }) {
  const summary = await Summary.findById(yearSummaryId);
  if (!summary) return;
  if (summary.year < CUTOFF_YEAR) {
    if (!options.silent) console.log(`⏭️ Skipping ${summary.year} (manual)`);
    return;
  }
  const profitMap = await calculateProfitShareForYear(yearSummaryId);
  const investments = await IndividualSummary.find({ yearSummaryId });
  if (investments.length === 0) return;
  const bulkOps = [];
  for (const inv of investments) {
    const autoReturn = profitMap.get(inv._id.toString()) || 0;
    bulkOps.push({
      updateOne: {
        filter: { _id: inv._id },
        update: { $set: { autoCalculatedReturn: autoReturn } }
      }
    });
  }
  if (bulkOps.length) await IndividualSummary.bulkWrite(bulkOps);
  if (!options.silent) {
    const totalDistributed = Array.from(profitMap.values()).reduce((a, b) => a + b, 0);
    console.log(`✅ ${summary.year}: auto returns = ₹${totalDistributed.toFixed(2)} (company profit: ₹${summary.netProfitAfterTax})`);
  }
}

async function autoComputeAllFutureYears() {
  const summaries = await Summary.find().sort({ year: 1 });
  let started = false;
  for (const summary of summaries) {
    if (!started && summary.year >= CUTOFF_YEAR) started = true;
    if (started) await autoComputeYear(summary._id);
  }
  console.log(`✅ Future years (≥ ${CUTOFF_YEAR}) recalculated.`);
}

module.exports = { autoComputeYear, autoComputeAllFutureYears, calculateProfitShareForYear };