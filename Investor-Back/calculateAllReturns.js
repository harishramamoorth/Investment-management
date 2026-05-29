// calculateAllReturns.js
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');
require('dotenv').config();
const Summary = require('./models/summary');

const IndividualSummary = require('./models/individualSummary');

// ------------------------------------------------------------------
// Helper: get the effective principal amount for a given fiscal year
// (handles reinvestments: if reinvested=true and addToPrincipal=true,
//  the principal includes the reinvestedAmount)
// ------------------------------------------------------------------
async function getEffectivePrincipalForYear(yearSummaryId) {
  const investments = await IndividualSummary.find({ yearSummaryId });
  const principalMap = new Map(); // investId -> effective principal for this FY
  for (const inv of investments) {
    const investId = inv.investId;
    const isReinvested = inv.reinvested === true || inv.reinvested === "true";
    const addToPrincipal = inv.addToPrincipal === true || inv.addToPrincipal === "true";
    let amount = Number(inv.amount) || 0;
    if (isReinvested && addToPrincipal) {
      amount += Number(inv.reinvestedAmount) || 0;
    }
    // Use the maximum principal across records for same investId (some years may have only part)
    if (!principalMap.has(investId) || principalMap.get(investId) < amount) {
      principalMap.set(investId, amount);
    }
  }
  return principalMap;
}

// ------------------------------------------------------------------
// 6‑STEP PROFIT‑SHARE CALCULATOR (correct)
// ------------------------------------------------------------------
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
  if (!fyStart || !fyEnd) {
    throw new Error(`❌ Missing FY dates for ${summary.year}. Please set fyStartDate and fyEndDate.`);
  }
  const totalDaysInFY = Math.round((fyEnd - fyStart) / (1000 * 60 * 60 * 24));

  // Get effective principal per investId for this fiscal year
  const effectivePrincipalMap = await getEffectivePrincipalForYear(yearSummaryId);
  // Total principal of ALL investments in this fiscal year (using effective principal)
  let totalPrincipal = 0;
  for (const princ of effectivePrincipalMap.values()) {
    totalPrincipal += princ;
  }
  if (totalPrincipal === 0) {
    const zeroMap = new Map();
    investments.forEach(inv => zeroMap.set(inv._id.toString(), 0));
    return zeroMap;
  }

  const rawWeights = [];
  const invDetails = [];

  for (const inv of investments) {
    const investId = inv.investId;
    const principal = effectivePrincipalMap.get(investId) || inv.amount || 0;
    const principalFraction = principal / totalPrincipal;         // Step 3: P%

    // Step 1: Days active inside the fiscal year
    const agreementDate = inv.agreementDate || inv.date;
    let activeDays = 0;
    if (agreementDate) {
      const effectiveStart = new Date(Math.max(agreementDate, fyStart));
      const effectiveEnd = inv.maturityDate
        ? new Date(Math.min(inv.maturityDate, fyEnd))
        : fyEnd;
      if (effectiveEnd > effectiveStart) {
        activeDays = Math.ceil((effectiveEnd - effectiveStart) / (1000 * 60 * 60 * 24));
        activeDays = Math.min(activeDays, totalDaysInFY);
      }
    }
    const durationFraction = activeDays / totalDaysInFY;         // Step 2: D%

    const rawWeight = principalFraction * durationFraction;      // Step 4: Raw share
    rawWeights.push(rawWeight);
    invDetails.push({
      id: inv._id.toString(),
      rawWeight,
      principal,
      activeDays,
    });
  }

  const sumRawWeights = rawWeights.reduce((a, b) => a + b, 0);
  if (sumRawWeights === 0) {
    const zeroMap = new Map();
    investments.forEach(inv => zeroMap.set(inv._id.toString(), 0));
    return zeroMap;
  }

  const profitMap = new Map();
  for (const inv of invDetails) {
    const normalizedWeight = inv.rawWeight / sumRawWeights;     // Step 5: Normalized share
    const yearlyReturn = companyProfit * normalizedWeight;      // Step 6: Actual return
    profitMap.set(inv.id, yearlyReturn);
  }
  return profitMap;
}

// ------------------------------------------------------------------
// Store results into `autoCalculatedReturn`
// ------------------------------------------------------------------
async function computeAndStoreForYear(yearSummaryId) {
  const summary = await Summary.findById(yearSummaryId);
  if (!summary) return;

  console.log(`\n📅 Processing ${summary.year} (company profit: ₹${summary.netProfitAfterTax})...`);
  const profitMap = await calculateProfitShareForYear(yearSummaryId);
  const investments = await IndividualSummary.find({ yearSummaryId });

  if (investments.length === 0) {
    console.log(`   ⚠️ No investments – skipping.`);
    return;
  }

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

  const totalAuto = Array.from(profitMap.values()).reduce((a, b) => a + b, 0);
  console.log(`   ✅ Stored total auto returns = ₹${totalAuto.toFixed(2)} (company profit: ₹${summary.netProfitAfterTax})`);
  if (Math.abs(totalAuto - summary.netProfitAfterTax) > 0.01) {
    console.warn(`   ⚠️ WARNING: Total auto (${totalAuto.toFixed(2)}) != company profit (${summary.netProfitAfterTax}) – check your data.`);
  }
}

async function main() {
  const uri = process.env.CONNECTION_STRING;
  if (!uri) {
    console.error('❌ CONNECTION_STRING not found in .env');
    process.exit(1);
  }
  await mongoose.connect(uri);
  console.log('✅ Connected to DB\n');

  const summaries = await Summary.find().sort({ year: 1 });
  console.log(`📅 Found ${summaries.length} fiscal years.\n`);

  for (const summary of summaries) {
    await computeAndStoreForYear(summary._id);
  }

  console.log('\n🎉 Done! Auto returns stored in `autoCalculatedReturn`.');
  console.log('   Manual fields are untouched.\n');
  process.exit(0);
}

main().catch(err => { console.error(err); process.exit(1); });