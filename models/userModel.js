const { v4: uuidv4 } = require('uuid');
const db = require('../db/database');

function createUser({ name, email, role, status = 'Active' }) {
  const id = uuidv4();
  const stmt = db.prepare(`
    INSERT INTO users (id, name, email, role, status)
    VALUES (?, ?, ?, ?, ?)
  `);
  stmt.run(id, name, email, role, status);
  return { id, name, email, role, status };
}

function getUsers() {
  const stmt = db.prepare('SELECT * FROM users');
  return stmt.all();
}

function getUserById(id) {
  const stmt = db.prepare('SELECT * FROM users WHERE id = ?');
  return stmt.get(id);
}

function updateUser(id, updates) {
  const user = getUserById(id);
  if (!user) return null;

  const { name, email, role, status } = { ...user, ...updates };
  const stmt = db.prepare(`
    UPDATE users SET name = ?, email = ?, role = ?, status = ?
    WHERE id = ?
  `);
  stmt.run(name, email, role, status, id);
  return { id, name, email, role, status };
}

function deleteUser(id) {
  const user = getUserById(id);
  if (!user) return null;

  const stmt = db.prepare('DELETE FROM users WHERE id = ?');
  stmt.run(id);
  return user;
}

module.exports = { createUser, getUsers, getUserById, updateUser, deleteUser };
