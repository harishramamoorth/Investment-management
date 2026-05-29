const YearlyInvestorSummary = require('../models/YearlyInvestorSummary');
const IndividualSummary = require('../models/individualSummary');

// Helper: extract financial year from a date (April–March)
function getFinancialYear(date) {
  if (!date) return null;
  const d = new Date(date);
  const year = d.getFullYear();
  const month = d.getMonth(); // 0 = Jan
  const fyStart = month >= 3 ? year : year - 1; // April = month 3
  return `${fyStart}-${fyStart + 1}`;
}

function checkBoolean(value) {
  return value === true || value === "true" || value === "Yes" || value === 1;
}

function getAmount(val) {
  if (typeof val === 'number') return val;
  if (!val) return 0;
  return Number(String(val).replace(/,/g, '')) || 0;
}

/**
 * Compute and store the yearly summary for one investor + one financial year.
 */
async function computeAndStoreYearlySummaryForInvestor(investorId, year) {
  // Fetch all individual summaries for this investor
  const allRecords = await IndividualSummary.find({ investorId }).lean();

  // Filter records that belong to the target financial year
  const yearRecords = allRecords.filter(record => {
    if (record.yearSummaryId && record.yearSummaryId.year) {
      return record.yearSummaryId.year === year;
    }
    const fy = getFinancialYear(record.date);
    return fy === year;
  });

  if (yearRecords.length === 0) {
    // No data for this year – remove any existing summary
    await YearlyInvestorSummary.deleteOne({ investorId, year });
    return null;
  }

  // --- Aggregation logic (mirrors your frontend calculateNetAmounts) ---
  const investmentMap = new Map(); // key = investId

  for (const inv of yearRecords) {
    const investId = inv.investId;
    if (!investmentMap.has(investId)) {
      investmentMap.set(investId, {
        initialInvestment: 0,
        reinvestedToPrincipal: 0,
        totalProfit: 0,
        paidInv: 0,
        paidRetActual: 0,
        paidRetVisible: 0,
      });
    }
    const item = investmentMap.get(investId);

    const isReinvested = checkBoolean(inv.reinvested);
    const currentAmount = getAmount(inv.amount);
    if (!isReinvested && currentAmount > item.initialInvestment) {
      item.initialInvestment = currentAmount;
    }

    if (isReinvested) {
      const shouldAddToPrincipal = checkBoolean(inv.addToPrincipal);
      const rAmount = getAmount(inv.reinvestedAmount);
      if (shouldAddToPrincipal) {
        item.reinvestedToPrincipal += rAmount;
      }
    }

    item.totalProfit += getAmount(inv.consolidatedProfit);

    const isPaid = checkBoolean(inv.status);
    const shouldDeduct = inv.deductFromTotal !== false;
    if (isPaid && shouldDeduct) {
      item.paidInv += getAmount(inv.paidInvestmentAmount);
      const paidRet = getAmount(inv.paidReturnsAmount);
      item.paidRetActual += paidRet;
      if (inv.showOnDashboard !== false) {
        item.paidRetVisible += paidRet;
      }
    }
  }

  let totalGrossInv = 0, totalGrossRet = 0, totalPaidInv = 0, totalPaidRet = 0;
  let totalNetInv = 0, totalNetRet = 0;

  for (const item of investmentMap.values()) {
    const totalInvestment = item.initialInvestment + item.reinvestedToPrincipal;
    const netInvestment = Math.max(0, totalInvestment - item.paidInv);
    const netReturns = Math.max(0, item.totalProfit - item.paidRetActual);
    totalGrossInv += totalInvestment;
    totalGrossRet += item.totalProfit;
    totalPaidInv += item.paidInv;
    totalPaidRet += item.paidRetVisible;
    totalNetInv += netInvestment;
    totalNetRet += netReturns;
  }

  const summaryData = {
    investorId,
    year,
    totalPrincipalInvested: totalGrossInv,
    totalGrossReturns: totalGrossRet,
    portfolioValue: totalGrossInv + totalGrossRet,
    principalWithdrawn: totalPaidInv,
    returnsWithdrawn: totalPaidRet,
    totalWithdrawn: totalPaidInv + totalPaidRet,
    remainingPrincipal: totalNetInv,
    remainingReturns: totalNetRet,
    netOutstandingBalance: totalNetInv + totalNetRet,
  };

  await YearlyInvestorSummary.findOneAndUpdate(
    { investorId, year },
    summaryData,
    { upsert: true, new: true }
  );

  return summaryData;
}

/**
 * Compute for all investors for a specific financial year.
 */
async function computeAllInvestorsForYear(year) {
  const investors = await IndividualSummary.distinct('investorId');
  for (const investorId of investors) {
    if (investorId) await computeAndStoreYearlySummaryForInvestor(investorId, year);
  }
}

/**
 * Compute for all investors and all years present in the data.
 */
async function computeAllInvestorsAllYears() {
  const allRecords = await IndividualSummary.find({}, 'date yearSummaryId').lean();
  const yearsSet = new Set();
  for (const record of allRecords) {
    if (record.yearSummaryId?.year) {
      yearsSet.add(record.yearSummaryId.year);
    } else if (record.date) {
      const fy = getFinancialYear(record.date);
      if (fy) yearsSet.add(fy);
    }
  }
  for (const year of yearsSet) {
    await computeAllInvestorsForYear(year);
  }
}

module.exports = {
  computeAndStoreYearlySummaryForInvestor,
  computeAllInvestorsForYear,
  computeAllInvestorsAllYears,
};