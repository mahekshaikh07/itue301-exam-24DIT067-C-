const router = require('express').Router();
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const { getHubs, updateHub } = require('../controllers/hubController');

router.get('/', getHubs);
router.patch('/:id', authGuard, authorize('agent'), updateHub);

module.exports = router;