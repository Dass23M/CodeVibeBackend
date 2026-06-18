const basePrices = {
  'Landing Page': 25000,
  'Full Web App': 120000,
  'API Integration': 60000,
  'E-commerce': 150000,
};

const featureCosts = {
  authentication: 15000,
  paymentGateway: 25000,
  adminDashboard: 30000,
  cms: 20000,
  multiLanguage: 18000,
};

const complexityMultiplier = {
  simple: 1,
  moderate: 1.4,
  complex: 1.9,
};

const calculateEstimate = ({ projectType, features = [], complexity = 'simple' }) => {
  const base = basePrices[projectType] || 50000;
  const featureTotal = features.reduce((sum, f) => sum + (featureCosts[f] || 0), 0);
  const multiplier = complexityMultiplier[complexity] || 1;

  const estimatedCost = Math.round((base + featureTotal) * multiplier);
  const estimatedDays = Math.round((estimatedCost / 5000) * 1.2);

  return { estimatedCost, estimatedDays };
};

module.exports = { calculateEstimate };
