// Investor-Back/fixReturnValues.js
const mongoose = require('mongoose');
const fs = require('fs').promises;
const path = require('path');
require('dotenv').config();

const IndividualSummary = require('./models/individualSummary');

async function fixReturnValues() {
  const uri = process.env.CONNECTION_STRING;
  if (!uri) {
    console.error('❌ CONNECTION_STRING not found in .env');
    process.exit(1);
  }

  await mongoose.connect(uri);
  console.log('Connected to DB');

  const backupFilePath = path.join(__dirname, 'backup.individualsummaries.json');
  let backupData;
  try {
    const fileContent = await fs.readFile(backupFilePath, 'utf8');
    backupData = JSON.parse(fileContent);
  } catch (err) {
    console.error('❌ Failed to read backup file:', err.message);
    process.exit(1);
  }

  if (!Array.isArray(backupData) || backupData.length === 0) {
    console.error('❌ Backup file is empty or not an array');
    process.exit(1);
  }

  // Create a map: _id (string) -> return fields from backup
  const returnMap = new Map();
  for (const doc of backupData) {
    const id = doc._id?.$oid || doc._id;
    if (id) {
      returnMap.set(id, {
        currentYearReturns: doc.currentYearReturns || 0,
        previousYearDueProfit: doc.previousYearDueProfit || 0,
        consolidatedProfit: doc.consolidatedProfit || 0,
        returnsOnInvestment: doc.returnsOnInvestment || 0,
      });
    }
  }

  // Find all current records in DB
  const currentRecords = await IndividualSummary.find({});
  console.log(`Found ${currentRecords.length} records in DB, ${returnMap.size} records in backup`);

  let updatedCount = 0;
  const bulkOps = [];

  for (const record of currentRecords) {
    const recordId = record._id.toString();
    const backupReturns = returnMap.get(recordId);
    if (backupReturns) {
      // Only update if values differ (optional, but safe)
      let needsUpdate = false;
      if (record.currentYearReturns !== backupReturns.currentYearReturns) needsUpdate = true;
      if (record.previousYearDueProfit !== backupReturns.previousYearDueProfit) needsUpdate = true;
      if (record.consolidatedProfit !== backupReturns.consolidatedProfit) needsUpdate = true;
      if (record.returnsOnInvestment !== backupReturns.returnsOnInvestment) needsUpdate = true;

      if (needsUpdate) {
        bulkOps.push({
          updateOne: {
            filter: { _id: record._id },
            update: {
              $set: {
                currentYearReturns: backupReturns.currentYearReturns,
                previousYearDueProfit: backupReturns.previousYearDueProfit,
                consolidatedProfit: backupReturns.consolidatedProfit,
                returnsOnInvestment: backupReturns.returnsOnInvestment,
              }
            }
          }
        });
        updatedCount++;
      }
    } else {
      console.warn(`⚠️ No backup found for record ${recordId} (investId: ${record.investId}) – skipping`);
    }
  }

  if (bulkOps.length > 0) {
    const result = await IndividualSummary.bulkWrite(bulkOps);
    console.log(`✅ Updated ${updatedCount} records with original return values.`);
    console.log(`Matched: ${result.matchedCount}, Modified: ${result.modifiedCount}`);
  } else {
    console.log('No records needed updating – all return values already correct.');
  }

  process.exit(0);
}

fixReturnValues().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});