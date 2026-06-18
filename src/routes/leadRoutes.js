const express = require('express');
const router = express.Router();
const { createLead, getLeads } = require('../controllers/leadController');
const { leadValidationRules } = require('../validators/leadValidator');
const validateRequest = require('../middleware/validateRequest');
const { leadFormLimiter } = require('../middleware/rateLimiter');

router.post('/', leadFormLimiter, leadValidationRules, validateRequest, createLead);
router.get('/', getLeads);

module.exports = router;
