const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Customer = require('../models/Customer');

const makeToken = (c) =>
  jwt.sign({ id: c._id, role: c.role }, process.env.JWT_SECRET, { expiresIn: '1h' });

const shape = (c) => ({ id: c._id, name: c.name, email: c.email, role: c.role });

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body; // role from client is ignored
    if (!password || password.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
    }
    const hashed = await bcrypt.hash(password, 10);
    const customer = await Customer.create({ name, email, password: hashed, phone, role: 'customer' });
    res.status(201).json({ success: true, data: { token: makeToken(customer), customer: shape(customer) } });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required' });
    }
    const customer = await Customer.findOne({ email: email.toLowerCase() }).select('+password');
    if (!customer || !(await bcrypt.compare(password, customer.password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }
    res.json({ success: true, data: { token: makeToken(customer), customer: shape(customer) } });
  } catch (err) { next(err); }
};