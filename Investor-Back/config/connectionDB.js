const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');

// Load .env from project root (ensures it works even when called from other scripts)
dotenv.config({ path: path.join(__dirname, '..', '.env') });

const connectDB = async () => {
  try {
    const uri = process.env.CONNECTION_STRING;
    if (!uri) {
      throw new Error('CONNECTION_STRING environment variable is not defined');
    }
    await mongoose.connect(uri);
    console.log('DB connected');
  } catch (err) {
    console.error('DB connection error:', err);
    process.exit(1);
  }
};

module.exports = connectDB;