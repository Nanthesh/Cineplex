const mongoose = require('mongoose');

const showtimeSchema = new mongoose.Schema({
    movieId: { type: Number, required: true, ref: 'Movie' },
    date: { type: String, required: true }, // Format: YYYY-MM-DD
    time: { type: String, required: true }, // Format: HH:mm
    seats: [
        {
            number: { type: String, required: true }, // e.g., A1, A2
            isBooked: { type: Boolean, default: false },
            userId: { type: String, default: null } // Firebase UID
        }
    ],
    price: { type: Number, default: 14.99 }
}, {
    timestamps: true
});

module.exports = mongoose.model('Showtime', showtimeSchema);
