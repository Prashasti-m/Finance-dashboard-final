'use strict';

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/user.model');
const AppError = require('../utils/AppError');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/constants');

/**
 * Signs a JWT for the given user ID.
 * @param {string} id - User MongoDB ObjectId
 * @returns {string} Signed JWT
 */
const signToken = (id) => jwt.sign({ id }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });

/**
 * Registers a new user, hashes the password, and returns a JWT.
 *
 * @param {{ name: string, email: string, password: string, role?: string }} body
 * @returns {Promise<{ user: Object, token: string }>}
 */
const register = async (body) => {
  const { name, email, password, role } = body;

  const existing = await User.findOne({ email });
  if (existing) {
    throw new AppError('An account with this email already exists.', 400);
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({ name, email, password: hashedPassword, role });

  const token = signToken(user._id);

  const userObj = user.toObject();
  delete userObj.password;

  return { user: userObj, token };
};

/**
 * Authenticates a user by email and password, returns a JWT on success.
 *
 * @param {{ email: string, password: string }} body
 * @returns {Promise<{ user: Object, token: string }>}
 */
const login = async (body) => {
  const { email, password } = body;

  const user = await User.findOne({ email }).select('+password');
  if (!user) {
    throw new AppError('Invalid credentials.', 401);
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new AppError('Invalid credentials.', 401);
  }

  if (!user.isActive) {
    throw new AppError('Your account has been deactivated. Contact an administrator.', 403);
  }

  const token = signToken(user._id);

  const userObj = user.toObject();
  delete userObj.password;

  return { user: userObj, token };
};

module.exports = { register, login };
