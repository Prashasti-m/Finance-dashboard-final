'use strict';

const express = require('express');
const router = express.Router();

const userController = require('../controllers/user.controller');
const authenticate = require('../middleware/authenticate');
const authorizeRoles = require('../middleware/authorizeRoles');
const validate = require('../validators/validate');
const { updateUserSchema } = require('../validators/user.validator');

router.use(authenticate, authorizeRoles('admin'));

router.get('/', userController.listUsers);
router.patch('/:id', validate(updateUserSchema), userController.updateUser);

module.exports = router;
