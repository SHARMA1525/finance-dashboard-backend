const { createUser, getUsers, getUserById, updateUser, deleteUser } = require('../models/userModel');

function handleCreateUser(req, res) {
  try {
    const user = createUser(req.body);
    res.status(201).json({ message: 'User created successfully', user });
  } catch (err) {
    if (err.message.includes('UNIQUE constraint failed')) {
      return res.status(400).json({ error: 'Bad Request', message: 'A user with this email already exists.' });
    }
    res.status(500).json({ error: 'Server Error', message: err.message });
  }
}

function handleGetUsers(req, res) {
  try {
    const users = getUsers();
    res.json({ users });
  } catch (err) {
    res.status(500).json({ error: 'Server Error', message: err.message });
  }
}

function handleUpdateUser(req, res) {
  try {
    const updated = updateUser(req.params.id, req.body);
    if (!updated) {
      return res.status(404).json({ error: 'Not Found', message: 'User not found.' });
    }
    res.json({ message: 'User updated successfully', user: updated });
  } catch (err) {
    if (err.message.includes('UNIQUE constraint failed')) {
      return res.status(400).json({ error: 'Bad Request', message: 'A user with this email already exists.' });
    }
    res.status(500).json({ error: 'Server Error', message: err.message });
  }
}

function handleDeleteUser(req, res) {
  try {
    const deleted = deleteUser(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: 'Not Found', message: 'User not found.' });
    }
    res.json({ message: 'User deleted successfully', user: deleted });
  } catch (err) {
    res.status(500).json({ error: 'Server Error', message: err.message });
  }
}

module.exports = { handleCreateUser, handleGetUsers, handleUpdateUser, handleDeleteUser };
