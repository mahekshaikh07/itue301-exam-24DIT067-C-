const mongoose = require('mongoose');

module.exports = (req, res, next) => {
  const { originHubId, destinationCity, weightKg, serviceType } = req.body;
  const errors = [];

  if (!mongoose.isObjectIdOrHexString(originHubId)) {
    errors.push('originHubId must be a valid hub ID');
  }
  if (typeof destinationCity !== 'string' || !destinationCity.trim()) {
    errors.push('destinationCity is required');
  }
  const numericWeight = Number(weightKg);
  if (
    (typeof weightKg !== 'number' && typeof weightKg !== 'string') ||
    String(weightKg).trim() === '' ||
    !Number.isFinite(numericWeight) ||
    numericWeight < 0.1 ||
    numericWeight > 30
  ) {
    errors.push('weightKg must be a number between 0.1 and 30');
  }
  if (serviceType !== undefined && !['standard', 'express'].includes(serviceType)) {
    errors.push('serviceType must be standard or express');
  }

  if (errors.length) {
    return res.status(400).json({ success: false, message: errors.join(', ') });
  }
  next();
};