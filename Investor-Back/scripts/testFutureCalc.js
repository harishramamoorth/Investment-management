const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');
require('dotenv').config();
const { autoComputeAllFutureYears } = require('../utils/futureReturnCalculator');

async function test() {
  const uri = process.env.CONNECTION_STRING;
  if (!uri) throw new Error('CONNECTION_STRING missing');
  await mongoose.connect(uri);
  console.log('Connected. Running future calculation...');
  await autoComputeAllFutureYears();
  console.log('Done.');
  process.exit(0);
}
test().catch(err => { console.error(err); process.exit(1); });