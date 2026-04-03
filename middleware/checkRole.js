function checkRole(...allowedRoles) {
  return (req, res, next) => {
    const userRole = req.headers['x-user-role'];

    if (!userRole) {
      return res.status(403).json({
        error: 'Forbidden',
        message: 'Missing x-user-role header. Please provide your role.',
      });
    }

    if (!allowedRoles.includes(userRole)) {
      return res.status(403).json({
        error: 'Forbidden',
        message: `Role "${userRole}" is not authorized. Required: ${allowedRoles.join(', ')}`,
      });
    }

    // Attach role to request for downstream use
    req.userRole = userRole;
    next();
  };
}

module.exports = checkRole;
