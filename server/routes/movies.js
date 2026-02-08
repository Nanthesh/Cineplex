const express = require('express');
const router = express.Router();
const {
    getMovies,
    getMovieById,
    createMovie,
    updateMovie,
    deleteMovie
} = require('../controllers/movieController');
const adminAuth = require('../middleware/adminAuth');

router.get('/', getMovies);
router.get('/:id', getMovieById);

// Admin Routes
router.post('/', adminAuth, createMovie);
router.put('/:id', adminAuth, updateMovie);
router.delete('/:id', adminAuth, deleteMovie);

module.exports = router;
