'use strict';

const userService = require('../services/user.service');
const catchAsync = require('../utils/catchAsync');
const sendResponse = require('../utils/sendResponse');

const listUsers = catchAsync(async (req, res) => {
  const result = await userService.listUsers(req.query);
  const { data, ...meta } = result;
  sendResponse(res, 200, data, meta);
});

const updateUser = catchAsync(async (req, res) => {
  const user = await userService.updateUser(req.params.id, req.body);
  sendResponse(res, 200, user);
});

module.exports = { listUsers, updateUser };
