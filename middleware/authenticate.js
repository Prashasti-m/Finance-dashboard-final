"use strict";

const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");
const { JWT_SECRET } = require("../config/constants");

/**
 * Verifies the Bearer JWT from the Authorization header.
 * Attaches the authenticated user document to req.user.
 */
const authenticate = catchAsync(async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(new AppError("No token provided. Please log in.", 401));
  }

  const token = authHeader.split(" ")[1];

  let decoded;
  try {
    decoded = jwt.verify(token, JWT_SECRET);
  } catch {
    return next(
      new AppError("Invalid or expired token. Please log in again.", 401),
    );
  }

  const user = await User.findById(decoded.id);
  if (!user) {
    return next(
      new AppError("User belonging to this token no longer exists.", 401),
    );
  }

  req.user = user;
  next();
});

module.exports = authenticate;
