'use strict';

const User = require('../models/user.model');
const AppError = require('../utils/AppError');

/**
 * Returns a paginated list of all users (passwords excluded).
 *
 * @param {{ page?: number, limit?: number }} query
 * @returns {Promise<{ data: Object[], totalCount: number, totalPages: number, currentPage: number, limit: number }>}
 */
const listUsers = async (query) => {
  const page = Math.max(parseInt(query.page, 10) || 1, 1);
  const limit = Math.max(parseInt(query.limit, 10) || 10, 1);
  const skip = (page - 1) * limit;

  const [data, totalCount] = await Promise.all([
    User.find().select('-password').lean().skip(skip).limit(limit),
    User.countDocuments(),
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
 * Updates a user's role or isActive status.
 *
 * @param {string} id - User MongoDB ObjectId
 * @param {{ role?: string, isActive?: boolean }} updates
 * @returns {Promise<Object>} Updated user document (without password)
 */
const updateUser = async (id, updates) => {
  const user = await User.findByIdAndUpdate(id, updates, {
    new: true,
    runValidators: true,
  }).select('-password');

  if (!user) {
    throw new AppError('User not found.', 404);
  }

  return user;
};

module.exports = { listUsers, updateUser };
