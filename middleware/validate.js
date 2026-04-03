function validateRecord(req, res, next) {
  const { amount, type, category, date } = req.body;

  if (amount === undefined || amount === null) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'amount is required.',
    });
  }

  if (typeof amount !== 'number' || amount <= 0) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'amount must be a positive number.',
    });
  }

  if (!type || !['income', 'expense'].includes(type)) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'type must be "income" or "expense".',
    });
  }

  if (!category || typeof category !== 'string') {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'category is required.',
    });
  }

  if (!date || typeof date !== 'string') {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'date is required (format: YYYY-MM-DD).',
    });
  }

  next();
}

/**
 * Validate user input
 */
function validateUser(req, res, next) {
  const { name, email, role } = req.body;

  if (!name || typeof name !== 'string') {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'name is required.',
    });
  }

  if (!email || typeof email !== 'string') {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'email is required.',
    });
  }

  // Simple email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'email must be a valid email address.',
    });
  }

  const validRoles = ['Viewer', 'Analyst', 'Admin'];
  if (!role || !validRoles.includes(role)) {
    return res.status(400).json({
      error: 'Bad Request',
      message: `role must be one of: ${validRoles.join(', ')}`,
    });
  }

  next();
}

module.exports = { validateRecord, validateUser };
