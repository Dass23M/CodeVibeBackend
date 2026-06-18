const asyncHandler = require('../utils/asyncHandler');
const Subscriber = require('../models/Subscriber');

const subscribe = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const existing = await Subscriber.findOne({ email });
  if (existing) {
    return res.status(200).json({ success: true, message: 'You are already subscribed.' });
  }
  await Subscriber.create({ email });
  res.status(201).json({ success: true, message: 'Subscribed successfully.' });
});

module.exports = { subscribe };
