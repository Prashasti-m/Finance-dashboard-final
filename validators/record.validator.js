'use strict';

const Joi = require('joi');

const createRecordSchema = Joi.object({
  amount: Joi.number().required(),
  type: Joi.string().valid('income', 'expense').required(),
  category: Joi.string().trim().min(1).max(100).required(),
  date: Joi.date().iso().optional(),
  notes: Joi.string().trim().max(500).optional().allow(''),
});

const updateRecordSchema = Joi.object({
  amount: Joi.number().optional(),
  type: Joi.string().valid('income', 'expense').optional(),
  category: Joi.string().trim().min(1).max(100).optional(),
  date: Joi.date().iso().optional(),
  notes: Joi.string().trim().max(500).optional().allow(''),
}).min(1);

module.exports = { createRecordSchema, updateRecordSchema };
