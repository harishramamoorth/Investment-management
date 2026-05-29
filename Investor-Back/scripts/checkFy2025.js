const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');
require('dotenv').config();
const Summary = require('../models/summary');

async function check() {
  const uri = process.env.CONNECTION_STRING;
  if (!uri) throw new Error('CONNECTION_STRING missing');
  await mongoose.connect(uri);
  let summary = await Summary.findOne({ year: '2025-2026' });
  if (!summary) {
    console.log('❌ No Summary for 2025-2026 – creating one...');
    summary = new Summary({
      year: '2025-2026',
      netProfitAfterTax: 1000000,
      fyStartDate: new Date(Date.UTC(2025, 3, 1)),   // April 1, 2025
      fyEndDate: new Date(Date.UTC(2026, 2, 31)),    // March 31, 2026
    });
    await summary.save();
    console.log('✅ Created 2025-2026 summary with profit ₹10,00,000');
  } else {
    console.log('Year:', summary.year);
    console.log('Net profit after tax:', summary.netProfitAfterTax);
    console.log('FY start:', summary.fyStartDate);
    console.log('FY end:', summary.fyEndDate);
    if (!summary.fyStartDate || !summary.fyEndDate) {
      summary.fyStartDate = new Date(Date.UTC(2025, 3, 1));
      summary.fyEndDate = new Date(Date.UTC(2026, 2, 31));
      await summary.save();
      console.log('✅ FY dates updated for 2025-2026');
    }
  }
  process.exit(0);
}
check().catch(err => { console.error(err); process.exit(1); });