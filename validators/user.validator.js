'use strict';

const Joi = require('joi');

const updateUserSchema = Joi.object({
  role: Joi.string().valid('viewer', 'analyst', 'admin').optional(),
  isActive: Joi.boolean().optional(),
}).min(1);

module.exports = { updateUserSchema };
