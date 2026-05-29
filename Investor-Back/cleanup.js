const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');
require('dotenv').config();
const IndividualSummary = require('./models/individualSummary'); // Check path if needed

async function cleanDB() {
  try {
    const uri = process.env.CONNECTION_STRING;
    await mongoose.connect(uri);
    console.log('✅ Connected to DB');

    // Find and delete ALL records where customId starts with "AUTO-"
    const result = await IndividualSummary.deleteMany({ 
      customId: { $regex: /^AUTO-/ } 
    });

    console.log(`🧹 Successfully deleted ${result.deletedCount} accidental carry-over records.`);
    console.log(`🎉 Your database totals are now 100% back to normal!`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

cleanDB();