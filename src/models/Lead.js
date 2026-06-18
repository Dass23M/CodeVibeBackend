const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    projectType: {
      type: String,
      enum: ['Landing Page', 'Full Web App', 'API Integration', 'E-commerce', 'Other'],
      required: true,
    },
    budgetRange: {
      type: String,
      enum: ['Under 50k', '50k - 150k', '150k - 300k', '300k+'],
      required: true,
    },
    timeline: { type: String, trim: true },
    description: { type: String, required: true },
    source: { type: String, default: 'website' },
    status: {
      type: String,
      enum: ['new', 'contacted', 'in-progress', 'closed'],
      default: 'new',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Lead', leadSchema);
