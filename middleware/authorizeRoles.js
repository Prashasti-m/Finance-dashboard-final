'use strict';

const AppError = require('../utils/AppError');

/**
 * Returns middleware that restricts access to users with the specified roles.
 * Also blocks inactive accounts.
 *
 * @param {...string} roles - Allowed role strings
 * @returns {import('express').RequestHandler}
 */
const authorizeRoles = (...roles) => (req, res, next) => {
  if (!req.user.isActive) {
    return next(new AppError('Your account has been deactivated. Contact an administrator.', 403));
  }

  if (!roles.includes(req.user.role)) {
    return next(new AppError('You do not have permission to perform this action.', 403));
  }

  next();
};

module.exports = authorizeRoles;
