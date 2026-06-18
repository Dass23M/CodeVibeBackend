const asyncHandler = require('../utils/asyncHandler');
const Lead = require('../models/Lead');
const { sendLeadNotification } = require('../services/emailService');
const logger = require('../utils/logger');

const createLead = asyncHandler(async (req, res) => {
  const lead = await Lead.create(req.body);

  try {
    await sendLeadNotification(lead);
  } catch (err) {
    logger.error(`Email notification failed: ${err.message}`);
  }

  res.status(201).json({ success: true, message: 'Thank you! We will get back to you soon.', data: lead });
});

const getLeads = asyncHandler(async (req, res) => {
  const leads = await Lead.find().sort({ createdAt: -1 });
  res.status(200).json({ success: true, count: leads.length, data: leads });
});

module.exports = { createLead, getLeads };
