const express = require('express');
const router = express.Router();
const { getEstimate } = require('../controllers/quoteController');
const { quoteValidationRules } = require('../validators/quoteValidator');
const validateRequest = require('../middleware/validateRequest');

router.post('/estimate', quoteValidationRules, validateRequest, getEstimate);

module.exports = router;
