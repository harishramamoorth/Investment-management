const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');
require('dotenv').config();
const IndividualSummary = require('../models/individualSummary');
const Summary = require('../models/summary');

async function check() {
  const uri = process.env.CONNECTION_STRING;
  if (!uri) throw new Error('CONNECTION_STRING missing');
  await mongoose.connect(uri);
  const summary2025 = await Summary.findOne({ year: '2025-2026' });
  if (!summary2025) {
    console.log('No 2025-2026 summary');
    process.exit(1);
  }
  const investments = await IndividualSummary.find({ yearSummaryId: summary2025._id });
  console.log(`Found ${investments.length} investments for 2025-2026`);
  let totalAuto = 0;
  for (const inv of investments) {
    totalAuto += inv.autoCalculatedReturn || 0;
    console.log(`- ${inv.investId}: autoReturn = ${inv.autoCalculatedReturn}`);
  }
  console.log(`\n✅ Total auto returns for 2025-2026: ₹${totalAuto.toFixed(2)}`);
  if (totalAuto === 0) {
    console.log('⚠️ Still zero – check that investments exist and the calculation ran.');
  }
  process.exit(0);
}
check();