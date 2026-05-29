const express = require('express');
const router = express.Router();
const Summary = require('../models/summary');
const { recomputeReturnsForYear } = require('../services/returnService');

// GET all summaries
router.get('/', async (req, res) => {
  try {
    const summaries = await Summary.find().sort({ year: 1 });
    res.json(summaries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET single summary
router.get('/:id', async (req, res) => {
  try {
    const summary = await Summary.findById(req.params.id);
    if (!summary) return res.status(404).json({ error: 'Not found' });
    res.json(summary);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST create new summary
router.post('/', async (req, res) => {
  try {
    const summary = new Summary(req.body);
    await summary.save();
    res.json({ summary });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT update summary – ⭐ triggers auto‑recalculation when profit changes
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Get the old document to compare profit
    const oldSummary = await Summary.findById(id);
    if (!oldSummary) return res.status(404).json({ error: 'Summary not found' });

    const oldProfit = oldSummary.netProfitAfterTax;
    const newProfit = updateData.netProfitAfterTax;

    // Update the summary
    const updated = await Summary.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });

    // If profit changed, recalculate auto returns for this fiscal year
    if (newProfit !== undefined && oldProfit !== newProfit) {
      await recomputeReturnsForYear(updated._id);
      console.log(`✅ Auto‑recalculated returns for ${updated.year} (profit: ₹${newProfit})`);
    }

    res.json({ summary: updated });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE summary
router.delete('/:id', async (req, res) => {
  try {
    await Summary.findByIdAndDelete(req.params.id);
    res.json({ message: 'Summary deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;