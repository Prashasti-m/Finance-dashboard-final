'use strict';

/**
 * Wraps an async Express handler and forwards any thrown errors to next().
 *
 * @param {Function} fn - Async route handler
 * @returns {Function} Express middleware
 */
const catchAsync = (fn) => (req, res, next) => {
  fn(req, res, next).catch(next);
};

module.exports = catchAsync;
