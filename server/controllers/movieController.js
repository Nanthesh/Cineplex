const Movie = require('../models/Movie');

// Get all movies
const getMovies = async (req, res) => {
    try {
        const { search, genre } = req.query;
        let query = {};

        if (search) {
            query.title = { $regex: search, $options: 'i' }; // Case-insensitive search
        }

        if (genre && genre !== 'All') {
            query.genre = genre;
        }

        const movies = await Movie.find(query);
        res.json(movies);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Get movie by ID
const getMovieById = async (req, res) => {
    try {
        const movie = await Movie.findOne({ id: req.params.id });
        if (movie) {
            res.json(movie);
        } else {
            res.status(404).json({ message: 'Movie not found' });
        }
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Create a new movie
const createMovie = async (req, res) => {
    try {
        const { title, image, genre, description, duration, rating } = req.body;

        // Auto-increment ID (simple logic)
        const lastMovie = await Movie.findOne().sort({ id: -1 });
        const newId = lastMovie ? lastMovie.id + 1 : 1;

        const newMovie = new Movie({
            id: newId,
            title,
            image,
            genre,
            description,
            duration,
            rating
        });

        const savedMovie = await newMovie.save();
        res.status(201).json(savedMovie);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// Update a movie
const updateMovie = async (req, res) => {
    try {
        const { title, image, genre, description, duration, rating } = req.body;
        const movie = await Movie.findOne({ id: req.params.id });

        if (movie) {
            movie.title = title || movie.title;
            movie.image = image || movie.image;
            movie.genre = genre || movie.genre;
            movie.description = description || movie.description;
            movie.duration = duration || movie.duration;
            movie.rating = rating || movie.rating;

            const updatedMovie = await movie.save();
            res.json(updatedMovie);
        } else {
            res.status(404).json({ message: 'Movie not found' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Delete a movie
const deleteMovie = async (req, res) => {
    try {
        const result = await Movie.deleteOne({ id: req.params.id });
        if (result.deletedCount > 0) {
            res.json({ message: 'Movie removed' });
        } else {
            res.status(404).json({ message: 'Movie not found' });
        }
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

module.exports = {
    getMovies,
    getMovieById,
    createMovie,
    updateMovie,
    deleteMovie
};
