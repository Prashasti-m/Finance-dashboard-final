'use strict';

/**
 * Sends a consistent success JSON response.
 *
 * @param {import('express').Response} res
 * @param {number} statusCode - HTTP status code
 * @param {*} data - Response payload
 * @param {Object} [meta] - Optional pagination or extra metadata
 */
const sendResponse = (res, statusCode, data, meta = {}) => {
  res.status(statusCode).json({ success: true, data, ...meta });
};

module.exports = sendResponse;
