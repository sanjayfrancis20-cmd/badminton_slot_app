const express = require('express');
const router = express.Router();
const {
  getCourts,
  getCoaches,
  getEquipment,
  getMyBookings
} = require('../controllers/publicController');

router.get('/courts', getCourts);
router.get('/coaches', getCoaches);
router.get('/equipment', getEquipment);
router.get('/bookings/my', getMyBookings);

module.exports = router;
