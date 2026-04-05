'use strict';

const express = require('express');
const router = express.Router();

const dashboardController = require('../controllers/dashboard.controller');
const authenticate = require('../middleware/authenticate');
const authorizeRoles = require('../middleware/authorizeRoles');

router.use(authenticate, authorizeRoles('admin', 'analyst'));

router.get('/summary', dashboardController.getSummary);
router.get('/by-category', dashboardController.getByCategory);
router.get('/monthly-trends', dashboardController.getMonthlyTrends);
router.get('/recent', dashboardController.getRecent);

module.exports = router;
