// const dns = require('dns');
// const path = require('path');
// const dotenv = require('dotenv');

// // Force load .env from current directory (same as backfill.js)
// dotenv.config({ path: path.join(__dirname, '.env') });

// try {
//   dns.setServers(['8.8.8.8', '8.8.4.4']);
//   console.log("DNS forcibly set to Google Public DNS");
// } catch (e) {
//   console.log("Could not set DNS:", e);
// }
// const yearlySummaryRoutes = require('./routes/yearlySummaryRoutes');
// const express = require('express');
// const cors = require('cors');
// const cookieParser = require('cookie-parser');
// const connectDB = require('./config/connectionDB');
// const aboutRoutes = require("./routes/about");
// const agreementRoutes = require("./routes/agreementForm");

// connectDB();

// const app = express();

// app.use(cors({
//   origin: process.env.CLIENT_URL,
//   credentials: true,
// }));

// app.use(cookieParser());
// app.use(express.json());

// const PORT = process.env.PORT || 5000;

// // --- REGISTER ROUTES ---
// app.use("/investor", require("./routes/investor"));
// app.use("/summary", require("./routes/summary"));
// app.use("/individualSummary", require("./routes/individualSummary"));
// app.use("/individualReturn", require("./routes/individualReturns"));
// app.use("/auth", require("./routes/login"));
// app.use('/about', aboutRoutes);
// app.use("/agreement", agreementRoutes);
// app.use("/api/returns", require("./routes/returns"));
// app.use('/api/rollover', require('./routes/rollover'));
// // Dummy API call for awake server
// app.get('/health', (req, res) => {
//   res.status(200).json({ status: 'ok', timestamp: Date.now() });
// });

// app.use('/api/yearly-summary', yearlySummaryRoutes);
// app.listen(PORT, () => {
//   console.log(`Server is running on port ${PORT}`);
// });
const dns = require('dns');
const path = require('path');
const dotenv = require('dotenv');

dotenv.config({ path: path.join(__dirname, '.env') });

try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
  console.log("DNS forcibly set to Google Public DNS");
} catch (e) {
  console.log("Could not set DNS:", e);
}
const yearlySummaryRoutes = require('./routes/yearlySummaryRoutes');
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const connectDB = require('./config/connectionDB');
const aboutRoutes = require("./routes/about");
const agreementRoutes = require("./routes/agreementForm");

connectDB();

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL,
  credentials: true,
}));

app.use(cookieParser());
app.use(express.json());

const PORT = process.env.PORT || 5000;

app.use("/investor", require("./routes/investor"));
app.use("/summary", require("./routes/summary"));
app.use("/individualSummary", require("./routes/individualSummary"));
app.use("/individualReturn", require("./routes/individualReturns"));
app.use("/auth", require("./routes/login"));
app.use('/about', aboutRoutes);
app.use("/agreement", agreementRoutes);
app.use("/api/returns", require("./routes/returns"));
app.use('/api/rollover', require('./routes/rollover'));
app.use("/api/auto-returns", require("./routes/autoReturn"));
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: Date.now() });
});
app.use('/api/yearly-summary', yearlySummaryRoutes);

// ========== ADD THIS BACKFILL ENDPOINT ==========


app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});