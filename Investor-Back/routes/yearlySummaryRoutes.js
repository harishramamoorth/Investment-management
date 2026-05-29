const express = require('express');
const router = express.Router();
const {
  getAll, 
  getYearlySummary,
  getAllYearlySummaries,
  recomputeYearlySummary,
  recomputeAll,
} = require('../controller/yearlySummaryController');

// ---> THIS IS THE MISSING PIECE THAT FIXES THE 404 <---
router.get('/', getAll);

// Public (or authenticated) endpoints
router.get('/:investorId/:year', getYearlySummary);
router.get('/:investorId', getAllYearlySummaries);

// Admin-only endpoints
router.post('/recompute/:investorId/:year', recomputeYearlySummary);
router.post('/recompute-all', recomputeAll);

module.exports = router;