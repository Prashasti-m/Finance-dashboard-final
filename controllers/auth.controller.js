'use strict';

const authService = require('../services/auth.service');
const catchAsync = require('../utils/catchAsync');
const sendResponse = require('../utils/sendResponse');

const register = catchAsync(async (req, res) => {
  const result = await authService.register(req.body);
  sendResponse(res, 201, result);
});

const login = catchAsync(async (req, res) => {
  const result = await authService.login(req.body);
  sendResponse(res, 200, result);
});

module.exports = { register, login };
