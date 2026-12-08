const calculateCharge = (weightKg, serviceType = 'standard') =>
  Math.round((50 + 20 * weightKg) * (serviceType === 'express' ? 1.5 : 1));

module.exports = calculateCharge;