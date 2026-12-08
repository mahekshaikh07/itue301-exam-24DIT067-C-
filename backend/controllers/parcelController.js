const Parcel = require('../models/Parcel');
const Hub = require('../models/Hub');
const Customer = require('../models/Customer');
const parcelEvents = require('../events/parcelEvents');

const FLOW = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];

// same formula as the frontend estimate
const calcCharge = (weightKg, serviceType) =>
  Math.round((50 + 20 * weightKg) * (serviceType === 'express' ? 1.5 : 1));

const makeTrackingId = () => 'SP' + Date.now() + Math.floor(100 + Math.random() * 900);

// POST /api/v1/parcels
exports.createParcel = async (req, res, next) => {
  try {
    const { originHubId, destinationCity, weightKg, serviceType = 'standard' } = req.body;

    const hub = await Hub.findById(originHubId);
    if (!hub || !hub.isOperational) {
      return res.status(400).json({ success: false, message: 'Origin hub does not exist or is not operational' });
    }

    const parcel = await Parcel.create({
      trackingId: makeTrackingId(),
      customerId: req.user.id,
      originHubId,
      destinationCity,
      weightKg: Number(weightKg),
      serviceType,
      charge: calcCharge(Number(weightKg), serviceType), // client charge is ignored
    });

    // send response first, notification runs in background
    res.status(201).json({ success: true, data: parcel });

    const customer = await Customer.findById(req.user.id);
    parcelEvents.emit('parcel-booked', {
      trackingId: parcel.trackingId,
      destinationCity: parcel.destinationCity,
      email: customer ? customer.email : 'unknown',
    });
  } catch (err) { next(err); }
};

// GET /api/v1/parcels/my
exports.getMyParcels = async (req, res, next) => {
  try {
    const parcels = await Parcel.find({ customerId: req.user.id })
      .populate('originHubId', 'name city')
      .sort({ createdAt: -1 });
    res.json({ success: true, data: parcels });
  } catch (err) { next(err); }
};

// PATCH /api/v1/parcels/:id/cancel
exports.cancelParcel = async (req, res, next) => {
  try {
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found' });

    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'You can only cancel your own parcel' });
    }
    if (parcel.status !== 'booked') {
      return res.status(400).json({ success: false, message: 'Only booked parcels can be cancelled' });
    }

    parcel.status = 'cancelled';
    await parcel.save();
    res.json({ success: true, data: parcel });
  } catch (err) { next(err); }
};

// PATCH /api/v1/parcels/:id/status   body: { "status": "in-transit" }
exports.updateStatus = async (req, res, next) => {
  try {
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) return res.status(404).json({ success: false, message: 'Parcel not found' });

    const currentIndex = FLOW.indexOf(parcel.status);
    const newIndex = FLOW.indexOf(req.body.status);

    if (currentIndex === -1 || newIndex !== currentIndex + 1) {
      return res.status(400).json({
        success: false,
        message: `Invalid move from ${parcel.status} to ${req.body.status}`,
      });
    }

    parcel.status = req.body.status;
    await parcel.save();
    res.json({ success: true, data: parcel });
  } catch (err) { next(err); }
};