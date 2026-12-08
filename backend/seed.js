require('dotenv').config();
const mongoose = require('mongoose');
const Hub = require('./models/Hub');

const hubs = [
  { name: 'Anand Central Hub', city: 'Anand', pincode: '388001', isOperational: true },
  { name: 'Nadiad Hub', city: 'Nadiad', pincode: '387001', isOperational: true },
  { name: 'Vadodara East Hub', city: 'Vadodara', pincode: '390019', isOperational: false },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Hub.deleteMany({});
    await Hub.insertMany(hubs);
    console.log('3 hubs seeded (1 not operational)');
  } catch (err) {
    console.error('Seed failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();