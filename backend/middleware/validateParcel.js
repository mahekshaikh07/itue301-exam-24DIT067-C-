module.exports = (req, res, next) => {
  const { destinationCity, weightKg, serviceType } = req.body;
  const errors = [];

  if (!destinationCity || !String(destinationCity).trim()) {
    errors.push('destinationCity is required');
  }
  if (weightKg === undefined || weightKg === '' || isNaN(Number(weightKg))) {
    errors.push('weightKg must be a number');
  }
  if (serviceType !== undefined && !['standard', 'express'].includes(serviceType)) {
    errors.push('serviceType must be standard or express');
  }

  if (errors.length) {
    return res.status(400).json({ success: false, message: errors.join(', ') });
  }
  next();
};