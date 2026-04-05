'use strict';

const FinancialRecord = require('../models/record.model');
const AppError = require('../utils/AppError');

/**
 * Creates a new financial record.
 *
 * @param {Object} body - Record fields (amount, type, category, date, notes)
 * @param {string} userId - ID of the authenticated user creating the record
 * @returns {Promise<Object>} Created FinancialRecord document
 */
const createRecord = async (body, userId) => {
  const record = await FinancialRecord.create({ ...body, createdBy: userId });
  return record;
};

/**
 * Returns a paginated, filtered list of non-deleted financial records.
 *
 * @param {{ type?: string, category?: string, startDate?: string, endDate?: string, search?: string, page?: number, limit?: number }} filters
 * @returns {Promise<{ data: Object[], totalCount: number, totalPages: number, currentPage: number, limit: number }>}
 */
const listRecords = async (filters) => {
  const { type, category, startDate, endDate, search } = filters;
  const page = Math.max(parseInt(filters.page, 10) || 1, 1);
  const limit = Math.max(parseInt(filters.limit, 10) || 10, 1);
  const skip = (page - 1) * limit;

  const query = { isDeleted: false };

  if (type) query.type = type;

  if (category) {
    query.category = { $regex: category, $options: 'i' };
  }

  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate) query.date.$lte = new Date(endDate);
  }

  if (search) {
    query.$or = [
      { category: { $regex: search, $options: 'i' } },
      { notes: { $regex: search, $options: 'i' } },
    ];
  }

  const [data, totalCount] = await Promise.all([
    FinancialRecord.find(query).lean().sort({ date: -1 }).skip(skip).limit(limit),
    FinancialRecord.countDocuments(query),
  ]);

  return {
    data,
    totalCount,
    totalPages: Math.ceil(totalCount / limit),
    currentPage: page,
    limit,
  };
};

/**
 * Retrieves a single non-deleted financial record by ID.
 *
 * @param {string} id - FinancialRecord MongoDB ObjectId
 * @returns {Promise<Object>} FinancialRecord document
 */
const getRecord = async (id) => {
  const record = await FinancialRecord.findOne({ _id: id, isDeleted: false }).lean();
  if (!record) {
    throw new AppError('Financial record not found.', 404);
  }
  return record;
};

/**
 * Updates a non-deleted financial record by ID.
 *
 * @param {string} id - FinancialRecord MongoDB ObjectId
 * @param {Object} updates - Fields to update
 * @returns {Promise<Object>} Updated FinancialRecord document
 */
const updateRecord = async (id, updates) => {
  const record = await FinancialRecord.findOneAndUpdate(
    { _id: id, isDeleted: false },
    updates,
    { new: true, runValidators: true }
  );

  if (!record) {
    throw new AppError('Financial record not found.', 404);
  }

  return record;
};

/**
 * Soft-deletes a financial record by setting isDeleted to true.
 *
 * @param {string} id - FinancialRecord MongoDB ObjectId
 * @returns {Promise<void>}
 */
const softDeleteRecord = async (id) => {
  const record = await FinancialRecord.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );

  if (!record) {
    throw new AppError('Financial record not found.', 404);
  }
};

module.exports = { createRecord, listRecords, getRecord, updateRecord, softDeleteRecord };
