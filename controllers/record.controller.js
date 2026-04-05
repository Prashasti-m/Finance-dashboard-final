'use strict';

const recordService = require('../services/record.service');
const catchAsync = require('../utils/catchAsync');
const sendResponse = require('../utils/sendResponse');

const createRecord = catchAsync(async (req, res) => {
  const record = await recordService.createRecord(req.body, req.user._id);
  sendResponse(res, 201, record);
});

const listRecords = catchAsync(async (req, res) => {
  const result = await recordService.listRecords(req.query);
  const { data, ...meta } = result;
  sendResponse(res, 200, data, meta);
});

const getRecord = catchAsync(async (req, res) => {
  const record = await recordService.getRecord(req.params.id);
  sendResponse(res, 200, record);
});

const updateRecord = catchAsync(async (req, res) => {
  const record = await recordService.updateRecord(req.params.id, req.body);
  sendResponse(res, 200, record);
});

const deleteRecord = catchAsync(async (req, res) => {
  await recordService.softDeleteRecord(req.params.id);
  sendResponse(res, 200, { message: 'Record deleted successfully.' });
});

module.exports = { createRecord, listRecords, getRecord, updateRecord, deleteRecord };
