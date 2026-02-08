const express = require('express');
const router = express.Router();
const { getShowtimesByMovieId, getShowtimeById } = require('../controllers/showtimeController');

router.get('/movie/:movieId', getShowtimesByMovieId);
router.get('/:id', getShowtimeById);

module.exports = router;
