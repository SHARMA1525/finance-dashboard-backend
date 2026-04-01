const { v4: uuidv4 } = require('uuid');
const db = require('../db/database');

function createRecord({ amount, type, category, date, notes = '', createdBy = null }) {
  const id = uuidv4();
  const stmt = db.prepare(`
    INSERT INTO records (id, amount, type, category, date, notes, createdBy)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `);
  stmt.run(id, amount, type, category, date, notes, createdBy);
  return { id, amount, type, category, date, notes, createdBy };
}

function getRecords(filters = {}) {
  let query = 'SELECT * FROM records WHERE 1=1';
  const params = [];
  if (filters.type) {
    query += ' AND type = ?';
    params.push(filters.type);
  }

  if (filters.category) {
    query += ' AND category = ?';
    params.push(filters.category);
  }

  if (filters.date) {
    query += ' AND date LIKE ?';
    params.push(`${filters.date}%`);
  }

  query += ' ORDER BY date DESC';

  const stmt = db.prepare(query);
  return stmt.all(...params);
}

function getRecordById(id) {
  const stmt = db.prepare('SELECT * FROM records WHERE id = ?');
  return stmt.get(id);
}

function updateRecord(id, updates) {
  const record = getRecordById(id);
  if (!record) return null;

  const { amount, type, category, date, notes } = { ...record, ...updates };
  const stmt = db.prepare(`
    UPDATE records SET amount = ?, type = ?, category = ?, date = ?, notes = ?
    WHERE id = ?
  `);
  stmt.run(amount, type, category, date, notes, id);
  return { id, amount, type, category, date, notes, createdBy: record.createdBy };
}

function deleteRecord(id) {
  const record = getRecordById(id);
  if (!record) return null;

  const stmt = db.prepare('DELETE FROM records WHERE id = ?');
  stmt.run(id);
  return record;
}

module.exports = { createRecord, getRecords, getRecordById, updateRecord, deleteRecord };
