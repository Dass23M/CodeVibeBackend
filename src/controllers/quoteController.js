const asyncHandler = require('../utils/asyncHandler');
const { calculateEstimate } = require('../services/quoteCalculator');

const getEstimate = asyncHandler(async (req, res) => {
  const estimate = calculateEstimate(req.body);
  res.status(200).json({ success: true, data: estimate });
});

module.exports = { getEstimate };
