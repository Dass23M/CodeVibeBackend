const { body } = require('express-validator');

const quoteValidationRules = [
  body('projectType').notEmpty().withMessage('Project type is required'),
  body('features').isArray({ min: 1 }).withMessage('Select at least one feature'),
  body('complexity').notEmpty().withMessage('Complexity level is required'),
];

module.exports = { quoteValidationRules };
