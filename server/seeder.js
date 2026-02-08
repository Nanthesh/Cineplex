const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const Movie = require('./models/Movie');
const Showtime = require('./models/Showtime');
const movies = require('./data/movies');

dotenv.config();

const importData = async () => {
    try {
        await connectDB();

        await Movie.deleteMany();
        await Showtime.deleteMany(); // Clear existing showtimes

        await Movie.insertMany(movies);

        // Create dummy showtimes for each movie
        const allMovies = await Movie.find({});
        const showtimes = [];

        for (const movie of allMovies) {
            // Add 3 showtimes for today
            const times = ['14:00', '19:00', '21:30'];
            for (const time of times) {
                showtimes.push({
                    movieId: movie.id, // Using the custom integer ID
                    date: new Date().toISOString().split('T')[0],
                    time: time,
                    seats: generateSeats(),
                    price: 16.50
                });
            }
        }

        await Showtime.insertMany(showtimes);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`${error}`);
        process.exit(1);
    }
};

const generateSeats = () => {
    const rows = ['A', 'B', 'C', 'D', 'E'];
    const seats = [];
    rows.forEach(row => {
        for (let i = 1; i <= 8; i++) {
            seats.push({
                number: `${row}${i}`,
                isBooked: Math.random() < 0.2, // 20% chance of being booked
                userId: null
            });
        }
    });
    return seats;
};

if (process.argv[2] === '-d') {
    importData();
} else {
    importData();
}
