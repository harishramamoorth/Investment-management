require('dotenv').config();
const mongoose = require('mongoose');
const dns = require('dns').promises;
const { computeAllInvestorsAllYears } = require('../services/yearlyAggregationService');

dns.setServers(['8.8.8.8', '8.8.4.4']);

async function srvToDirectUri(srvUri) {
  const match = srvUri.match(/^mongodb\+srv:\/\/([^@]+@)?([^\/?]+)(\/[^?]*)?(\?.*)?$/);
  if (!match) throw new Error('Invalid SRV URI');
  const credentials = match[1] || '';
  const hostname = match[2];
  const dbPath = match[3] || '';
  const query = match[4] || '';
  const srvRecords = await dns.resolveSrv(`_mongodb._tcp.${hostname}`);
  if (!srvRecords || srvRecords.length === 0) throw new Error(`No SRV records for ${hostname}`);
  const hosts = srvRecords.map(rec => `${rec.name}:${rec.port}`);
  let replicaSetParam = 'replicaSet=atlas';
  if (query.includes('replicaSet=')) replicaSetParam = query.match(/replicaSet=[^&]+/)[0];
  let directUri = `mongodb://${credentials}${hosts.join(',')}${dbPath}`;
  if (!directUri.includes('?')) directUri += `?${replicaSetParam}`;
  else directUri += `&${replicaSetParam}`;
  if (!directUri.includes('ssl=true')) directUri += '&ssl=true';
  if (!directUri.includes('authSource=admin')) directUri += '&authSource=admin';
  return directUri;
}

(async () => {
  try {
    let connectionUri = process.env.CONNECTION_STRING;
    if (!connectionUri) {
      console.error('CONNECTION_STRING not defined in .env');
      process.exit(1);
    }
    console.log('Original URI:', connectionUri);
    if (connectionUri.startsWith('mongodb+srv://')) {
      console.log('Resolving SRV records...');
      connectionUri = await srvToDirectUri(connectionUri);
      console.log('Direct URI constructed:', connectionUri);
    }
    console.log('Attempting to connect...');
    await mongoose.connect(connectionUri);
    console.log('Connected to MongoDB.');
    console.log('Backfilling yearly summaries...');
    await computeAllInvestorsAllYears();
    console.log('Backfill complete.');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
})();