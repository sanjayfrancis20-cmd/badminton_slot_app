const express = require('express');
const router = express.Router();
const {
  pricePreview,
  createBooking,
  cancelBooking
} = require('../controllers/bookingController');

router.post('/price-preview', pricePreview);
router.post('/', createBooking);
router.patch('/:id/cancel', cancelBooking);

module.exports = router;
