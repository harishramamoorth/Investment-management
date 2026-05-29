// Investor-Back/routes/rollover.js
const express = require('express');
const router = express.Router();
const { rolloverReinvestments } = require('../utils/rollover');

router.post('/:fromYearId/:toYearId', async (req, res) => {
  try {
    await rolloverReinvestments(req.params.fromYearId, req.params.toYearId);
    res.json({ success: true, message: 'Rollover stub executed (no changes).' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;