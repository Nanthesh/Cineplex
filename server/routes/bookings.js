const express = require('express');
const router = express.Router();
const { createBooking, getUserBookings, getAllBookings } = require('../controllers/bookingController');
const adminAuth = require('../middleware/adminAuth');

router.post('/', createBooking);
router.get('/', adminAuth, getAllBookings);
router.get('/user/:userId', getUserBookings);

module.exports = router;
