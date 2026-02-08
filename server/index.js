const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const admin = require('./firebase-admin');
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const app = express();
const PORT = process.env.PORT || 5001;

const movieRoutes = require('./routes/movies');
const showtimeRoutes = require('./routes/showtimes');
const bookingRoutes = require('./routes/bookings');
const paymentRoutes = require('./routes/payments');

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/movies', movieRoutes);
app.use('/api/showtimes', showtimeRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/payments', paymentRoutes);

app.get('/', (req, res) => {
    res.send('Cineplex Replica API is running');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
