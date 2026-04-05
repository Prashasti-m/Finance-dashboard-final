'use strict';

const dashboardService = require('../services/dashboard.service');
const catchAsync = require('../utils/catchAsync');
const sendResponse = require('../utils/sendResponse');

const getSummary = catchAsync(async (req, res) => {
  const data = await dashboardService.getSummary();
  sendResponse(res, 200, data);
});

const getByCategory = catchAsync(async (req, res) => {
  const data = await dashboardService.getByCategory();
  sendResponse(res, 200, data);
});

const getMonthlyTrends = catchAsync(async (req, res) => {
  const data = await dashboardService.getMonthlyTrends();
  sendResponse(res, 200, data);
});

const getRecent = catchAsync(async (req, res) => {
  const data = await dashboardService.getRecent();
  sendResponse(res, 200, data);
});

module.exports = { getSummary, getByCategory, getMonthlyTrends, getRecent };
