const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
    userId: { type: String, required: true }, // Firebase UID
    showtimeId: { type: mongoose.Schema.Types.ObjectId, ref: 'Showtime', required: true },
    movieId: { type: Number, required: true, ref: 'Movie' },
    movieTitle: { type: String, required: true },
    seats: [{ type: String, required: true }], // Array of seat numbers
    totalPrice: { type: Number, required: true },
    bookingDate: { type: Date, default: Date.now }
}, {
    timestamps: true
});

module.exports = mongoose.model('Booking', bookingSchema);
