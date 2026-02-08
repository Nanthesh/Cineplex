const Showtime = require('../models/Showtime');

// Get showtimes for a specific movie
const getShowtimesByMovieId = async (req, res) => {
    try {
        const showtimes = await Showtime.find({ movieId: req.params.movieId });
        res.json(showtimes);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get single showtime with seat info
const getShowtimeById = async (req, res) => {
    try {
        const showtime = await Showtime.findById(req.params.id);
        if (showtime) {
            res.json(showtime);
        } else {
            res.status(404).json({ message: 'Showtime not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getShowtimesByMovieId,
    getShowtimeById
};
