// const express = require('express');
// const router = express.Router();
// const { autoComputeAllFutureYears } = require('../utils/futureReturnCalculator');

// router.post('/calculate-future', async (req, res) => {
//   try {
//     await autoComputeAllFutureYears();
//     res.json({ success: true, message: 'Future years calculated using profit‑share model.' });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, error: err.message });
//   }
// });

// module.exports = router;
const express = require('express');
const router = express.Router();
const { autoComputeAllFutureYears } = require('../utils/futureReturnCalculator');

// CHANGE HERE: Changed '/calculate-future' to '/recalc-all'
router.post('/recalc-all', async (req, res) => {
  try {
    await autoComputeAllFutureYears();
    res.json({ success: true, message: 'Future years calculated using profit‑share model.' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;