const { getSummary, getCategorySummary, getMonthlySummary } = require('../models/summaryModel');

function handleGetSummary(req, res) {
  try {
    const summary = getSummary();
    res.json({ summary });
  } catch (err) {
    res.status(500).json({ error: 'Server Error', message: err.message });
  }
}

function handleGetCategorySummary(req, res) {
  try {
    const categories = getCategorySummary();
    res.json({ categories });
  } catch (err) {
    res.status(500).json({ error: 'Server Error', message: err.message });
  }
}

function handleGetMonthlySummary(req, res) {
  try {
    const months = getMonthlySummary();
    res.json({ months });
  } catch (err) {
    res.status(500).json({ error: 'Server Error', message: err.message });
  }
}

module.exports = { handleGetSummary, handleGetCategorySummary, handleGetMonthlySummary };
