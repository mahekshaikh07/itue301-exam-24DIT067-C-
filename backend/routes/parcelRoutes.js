const router = require('express').Router();
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateParcel = require('../middleware/validateParcel');
const c = require('../controllers/parcelController');

router.post('/', authGuard, authorize('customer'), validateParcel, c.createParcel);
router.get('/', authGuard, authorize('agent', 'admin'), c.getAllParcels);
router.get('/my', authGuard, authorize('customer'), c.getMyParcels);
router.patch('/:id/cancel', authGuard, c.cancelParcel); // owner check is inside the controller
router.patch('/:id/status', authGuard, authorize('agent', 'admin'), c.updateStatus);

module.exports = router;