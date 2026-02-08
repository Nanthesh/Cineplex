const mongoose = require('mongoose');

const movieSchema = new mongoose.Schema({
    id: { type: Number, required: true, unique: true }, // Keeping 'id' for compatibility with frontend code
    title: { type: String, required: true },
    image: { type: String, required: true },
    description: String,
    genre: String,
    duration: String,
    rating: String,
}, {
    timestamps: true
});

module.exports = mongoose.model('Movie', movieSchema);
