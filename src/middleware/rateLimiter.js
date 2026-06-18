const rateLimit = require('express-rate-limit');

const leadFormLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { success: false, message: 'Too many submissions. Please try again later.' },
});

module.exports = { leadFormLimiter };
