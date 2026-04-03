const express = require('express');
const router = express.Router();
const checkRole = require('../middleware/checkRole');
const { validateRecord } = require('../middleware/validate');
const {
  handleCreateRecord,
  handleGetRecords,
  handleUpdateRecord,
  handleDeleteRecord,
} = require('../controllers/recordController');

router.get('/', checkRole('Analyst', 'Admin'), handleGetRecords);

router.post('/', checkRole('Admin'), validateRecord, handleCreateRecord);

router.put('/:id', checkRole('Admin'), handleUpdateRecord);

router.delete('/:id', checkRole('Admin'), handleDeleteRecord);

module.exports = router;
