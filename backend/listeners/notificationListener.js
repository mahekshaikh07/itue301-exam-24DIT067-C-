const parcelEvents = require('../events/parcelEvents');

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

parcelEvents.on('parcel-booked', async ({ trackingId, destinationCity, email }) => {
  try {
    console.log(`[NOTIFY] start ${new Date().toISOString()} - SMS for ${trackingId} to ${destinationCity} (${email})`);
    await delay(2000); // fake SMS taking 2 seconds
    console.log(`[NOTIFY] done ${new Date().toISOString()} - SMS sent for ${trackingId}`);
  } catch (err) {
    console.error('[NOTIFY] error:', err.message);
  }
});