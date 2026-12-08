const assert = require('node:assert/strict');
const test = require('node:test');
const calculateCharge = require('../utils/charge');
const validateParcel = require('../middleware/validateParcel');

test('calculates standard and express parcel charges', () => {
  assert.equal(calculateCharge(2, 'standard'), 90);
  assert.equal(calculateCharge(2, 'express'), 135);
});

test('accepts a parcel payload matching the model limits', () => {
  let nextCalled = false;
  const response = {
    status() { return this; },
    json(body) { this.body = body; },
  };

  validateParcel(
    {
      body: {
        originHubId: '507f1f77bcf86cd799439011',
        destinationCity: 'Vadodara',
        weightKg: 2,
        serviceType: 'express',
      },
    },
    response,
    () => { nextCalled = true; }
  );

  assert.equal(nextCalled, true);
  assert.equal(response.body, undefined);
});

test('rejects invalid hub IDs and out-of-range parcel weights', () => {
  const response = {
    statusCode: undefined,
    body: undefined,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
    },
  };

  validateParcel(
    {
      body: {
        originHubId: 'not-an-object-id',
        destinationCity: 'Vadodara',
        weightKg: 31,
        serviceType: 'express',
      },
    },
    response,
    () => assert.fail('Invalid parcel payload should not continue'),
  );

  assert.equal(response.statusCode, 400);
  assert.match(response.body.message, /originHubId/);
  assert.match(response.body.message, /weightKg/);
});
