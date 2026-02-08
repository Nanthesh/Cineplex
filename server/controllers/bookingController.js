const Booking = require('../models/Booking');
const Showtime = require('../models/Showtime');
const Movie = require('../models/Movie');

// Create a new booking
const createBooking = async (req, res) => {
    const { userId, showtimeId, seats, totalPrice, movieTitle, movieId } = req.body;

    try {
        // 1. Verify showtime and seats availability
        const showtime = await Showtime.findById(showtimeId);
        if (!showtime) {
            return res.status(404).json({ message: 'Showtime not found' });
        }

        // Check if any selected seat is already booked
        const seatsUnavailable = showtime.seats.filter(s => seats.includes(s.number) && s.isBooked);
        if (seatsUnavailable.length > 0) {
            return res.status(400).json({ message: `Seats ${seatsUnavailable.map(s => s.number).join(', ')} are already booked` });
        }

        // 2. Update Showtime seats to booked
        showtime.seats = showtime.seats.map(s => {
            if (seats.includes(s.number)) {
                return { ...s, isBooked: true, userId: userId };
            }
            return s;
        });
        await showtime.save();

        // 3. Create Booking record
        const booking = new Booking({
            userId,
            showtimeId,
            movieId,
            movieTitle,
            seats,
            totalPrice
        });

        const createdBooking = await booking.save();
        res.status(201).json(createdBooking);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get bookings by User ID
const getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ userId: req.params.userId }).sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get all bookings (Admin)
const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 });
        res.json(bookings);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createBooking,
    getUserBookings,
    getAllBookings
};
