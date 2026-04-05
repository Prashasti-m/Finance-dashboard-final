"use strict";

const express = require("express");
const router = express.Router();

const recordController = require("../controllers/record.controller");
const authenticate = require("../middleware/authenticate");
const authorizeRoles = require("../middleware/authorizeRoles");
const validate = require("../validators/validate");
const {
  createRecordSchema,
  updateRecordSchema,
} = require("../validators/record.validator");

// All record routes require authentication
router.use(authenticate);

router.post(
  "/",
  authorizeRoles("admin"),
  validate(createRecordSchema),
  recordController.createRecord,
);
router.get(
  "/",
  authorizeRoles("admin", "analyst"),
  recordController.listRecords,
);
router.get(
  "/:id",
  authorizeRoles("admin", "analyst", "viewer"),
  recordController.getRecord,
);
router.patch(
  "/:id",
  authorizeRoles("admin"),
  validate(updateRecordSchema),
  recordController.updateRecord,
);
router.delete("/:id", authorizeRoles("admin"), recordController.deleteRecord);

module.exports = router;
