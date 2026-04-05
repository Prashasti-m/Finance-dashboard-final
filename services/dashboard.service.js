'use strict';

const FinancialRecord = require('../models/record.model');

const BASE_MATCH = { $match: { isDeleted: false } };

/**
 * Computes total income, total expenses, and net balance using aggregation.
 *
 * @returns {Promise<{ totalIncome: number, totalExpenses: number, netBalance: number }>}
 */
const getSummary = async () => {
  const results = await FinancialRecord.aggregate([
    BASE_MATCH,
    {
      $group: {
        _id: '$type',
        total: { $sum: '$amount' },
      },
    },
  ]);

  let totalIncome = 0;
  let totalExpenses = 0;

  for (const item of results) {
    if (item._id === 'income') totalIncome = item.total;
    if (item._id === 'expense') totalExpenses = item.total;
  }

  return { totalIncome, totalExpenses, netBalance: totalIncome - totalExpenses };
};

/**
 * Returns financial totals grouped by category.
 *
 * @returns {Promise<Array<{ category: string, total: number, count: number }>>}
 */
const getByCategory = async () => {
  return FinancialRecord.aggregate([
    BASE_MATCH,
    {
      $group: {
        _id: '$category',
        total: { $sum: '$amount' },
        count: { $sum: 1 },
      },
    },
    {
      $project: {
        _id: 0,
        category: '$_id',
        total: 1,
        count: 1,
      },
    },
    { $sort: { total: -1 } },
  ]);
};

/**
 * Returns monthly income and expense totals sorted ascending by year and month.
 *
 * @returns {Promise<Array<{ year: number, month: number, income: number, expenses: number }>>}
 */
const getMonthlyTrends = async () => {
  const results = await FinancialRecord.aggregate([
    BASE_MATCH,
    {
      $group: {
        _id: {
          year: { $year: '$date' },
          month: { $month: '$date' },
          type: '$type',
        },
        total: { $sum: '$amount' },
      },
    },
    { $sort: { '_id.year': 1, '_id.month': 1 } },
  ]);

  const monthMap = new Map();

  for (const item of results) {
    const key = `${item._id.year}-${item._id.month}`;
    if (!monthMap.has(key)) {
      monthMap.set(key, { year: item._id.year, month: item._id.month, income: 0, expenses: 0 });
    }
    const entry = monthMap.get(key);
    if (item._id.type === 'income') entry.income = item.total;
    if (item._id.type === 'expense') entry.expenses = item.total;
  }

  return Array.from(monthMap.values()).sort((a, b) => a.year - b.year || a.month - b.month);
};

/**
 * Returns the 5 most recent non-deleted financial records sorted by date descending.
 *
 * @returns {Promise<Object[]>}
 */
const getRecent = async () => {
  return FinancialRecord.aggregate([
    BASE_MATCH,
    { $sort: { date: -1 } },
    { $limit: 5 },
  ]);
};

module.exports = { getSummary, getByCategory, getMonthlyTrends, getRecent };
