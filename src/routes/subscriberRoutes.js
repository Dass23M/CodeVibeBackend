const express = require('express');
const router = express.Router();
const { subscribe } = require('../controllers/subscriberController');
const { leadFormLimiter } = require('../middleware/rateLimiter');

router.post('/', leadFormLimiter, subscribe);

module.exports = router;
