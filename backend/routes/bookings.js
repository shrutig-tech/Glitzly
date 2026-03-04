const express = require('express');
const router = express.Router();
const {
  createBooking,
  getMyBookings,
  getSalonBookings,
  updateBookingStatus,
  cancelBooking,
  getBookedSlots,
} = require('../controllers/bookingController');
const { protect, ownerOnly } = require('../middleware/auth');

router.post('/', protect, createBooking);
router.get('/my', protect, getMyBookings);
router.get('/salon/:salonId', protect, ownerOnly, getSalonBookings);
router.get('/slots/:salonId/:date', getBookedSlots);
router.put('/:id/status', protect, ownerOnly, updateBookingStatus);
router.put('/:id/cancel', protect, cancelBooking);

module.exports = router;
