const Hub = require('../models/Hub');
const cache = require('../utils/cache');

exports.getHubs = async (req, res, next) => {
  try {
    const cached = cache.get('hubs:all');
    if (cached) {
      res.set('X-Cache', 'HIT');
      return res.json({ success: true, data: cached });
    }
    const hubs = await Hub.find().sort({ name: 1 }).lean();
    cache.set('hubs:all', hubs);
    res.set('X-Cache', 'MISS');
    res.json({ success: true, data: hubs });
  } catch (err) { next(err); }
};

exports.updateHub = async (req, res, next) => {
  try {
    const hub = await Hub.findById(req.params.id);
    if (!hub) return res.status(404).json({ success: false, message: 'Hub not found' });

    hub.isOperational = !hub.isOperational; // toggle
    await hub.save();

    cache.del('hubs:all'); // next GET will be MISS
    res.json({ success: true, data: hub });
  } catch (err) { next(err); }
};