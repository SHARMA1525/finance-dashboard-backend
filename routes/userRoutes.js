const express = require('express');
const router = express.Router();
const checkRole = require('../middleware/checkRole');
const { validateUser } = require('../middleware/validate');
const {
  handleCreateUser,
  handleGetUsers,
  handleUpdateUser,
  handleDeleteUser,
} = require('../controllers/userController');

router.get('/', checkRole('Viewer', 'Analyst', 'Admin'), handleGetUsers);

router.post('/', checkRole('Admin'), validateUser, handleCreateUser);

router.patch('/:id', checkRole('Admin'), handleUpdateUser);

router.delete('/:id', checkRole('Admin'), handleDeleteUser);

module.exports = router;
