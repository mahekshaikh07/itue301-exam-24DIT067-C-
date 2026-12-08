require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Hub = require('./models/Hub');
const Customer = require('./models/Customer');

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

    // test agent account (role can only be set directly in the DB, never via /register)
    const exists = await Customer.findOne({ email: 'agent@swiftparcel.test' });
    if (!exists) {
      await Customer.create({
        name: 'Test Agent',
        email: 'agent@swiftparcel.test',
        password: await bcrypt.hash('agent123', 10),
        phone: '9999999999',
        role: 'agent',
      });
      console.log('Agent created: agent@swiftparcel.test / agent123');
    }
  } catch (err) {
    console.error('Seed failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();