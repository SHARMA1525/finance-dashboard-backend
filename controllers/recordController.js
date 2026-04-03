const { createRecord, getRecords, getRecordById, updateRecord, deleteRecord } = require('../models/recordModel');

function handleCreateRecord(req, res) {
  try {
    const record = createRecord(req.body);
    res.status(201).json({ message: 'Record created successfully', record });
  } catch (err) {
    res.status(500).json({ error: 'Server Error', message: err.message });
  }
}

function handleGetRecords(req, res) {
  try {
    const filters = {
      type: req.query.type,
      category: req.query.category,
      date: req.query.date,
    };
    const records = getRecords(filters);
    res.json({ records });
  } catch (err) {
    res.status(500).json({ error: 'Server Error', message: err.message });
  }
}

function handleUpdateRecord(req, res) {
  try {
    const updated = updateRecord(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Not Found', message: 'Record not found.' });
    }
    res.json({ message: 'Record updated successfully', record: updated });
  } catch (err) {
    res.status(500).json({ error: 'Server Error', message: err.message });
  }
}

function handleDeleteRecord(req, res) {
  try {
    const deleted = deleteRecord(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Not Found', message: 'Record not found.' });
    }
    res.json({ message: 'Record deleted successfully', record: deleted });
  } catch (err) {
    res.status(500).json({ error: 'Server Error', message: err.message });
  }
}

module.exports = { handleCreateRecord, handleGetRecords, handleUpdateRecord, handleDeleteRecord };
