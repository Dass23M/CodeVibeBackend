const { body } = require('express-validator');

const leadValidationRules = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('projectType').notEmpty().withMessage('Project type is required'),
  body('budgetRange').notEmpty().withMessage('Budget range is required'),
  body('description').trim().notEmpty().withMessage('Project description is required'),
];

module.exports = { leadValidationRules };
