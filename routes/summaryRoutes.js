const express = require('express');
const router = express.Router();
const checkRole = require('../middleware/checkRole');
const {
  handleGetSummary,
  handleGetCategorySummary,
  handleGetMonthlySummary,
} = require('../controllers/summaryController');

router.get('/', checkRole('Analyst', 'Admin'), handleGetSummary);

router.get('/category', checkRole('Analyst', 'Admin'), handleGetCategorySummary);

router.get('/monthly', checkRole('Analyst', 'Admin'), handleGetMonthlySummary);

module.exports = router;
