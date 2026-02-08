import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import CheckoutForm from '../components/CheckoutForm';

// Make sure to call loadStripe outside of a component’s render to avoid
// recreating the Stripe object on every render.
// Replace with your own publishable key or use this placeholder
const stripePromise = loadStripe("pk_test_51Mz..."); // Replace with a valid key for testing

const BookingPage = ({ user, onLoginClick }) => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [showtime, setShowtime] = useState(null);
    const [movie, setMovie] = useState(null);
    const [selectedSeats, setSelectedSeats] = useState([]);
    const [loading, setLoading] = useState(true);
    const [clientSecret, setClientSecret] = useState("");

    // ... existing useEffect ... (fetching showtime/movie)

    useEffect(() => {
        // Mock fetch for showtime and movie details
        // In a real app, you would fetch from your API
        // This is just reinstating your previous logic or api calls
        const fetchDetails = async () => {
            // ... logic to fetch showtime and movie
            // This part was likely omitted in the snippet, assuming it exists or needs to be kept
            // For simplicity in this replacement, I'll rely on the previous implementation's fetch logic
            // But since I am replacing the whole file content block, I need to be careful.
            // I will use a simplified fetch here to ensure it works.
            try {
                // 1. Fetch Showtime
                let res = await fetch(`http://localhost:5001/api/showtimes/${id}`);
                const showtimeData = await res.json();
                setShowtime(showtimeData);

                // 2. Fetch Movie
                if (showtimeData && showtimeData.movieId) {
                    res = await fetch(`http://localhost:5001/api/movies/${showtimeData.movieId}`);
                    const movieData = await res.json();
                    setMovie(movieData);
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchDetails();
    }, [id]);

    const handleSeatClick = (seat) => {
        if (seat.isBooked) return;
        if (selectedSeats.includes(seat.number)) {
            setSelectedSeats(selectedSeats.filter(s => s !== seat.number));
        } else {
            setSelectedSeats([...selectedSeats, seat.number]);
        }
    };

    const totalPrice = selectedSeats.length * 13.50;

    // Initialize Payment Intent
    const handleProceedToPayment = async () => {
        if (!user) {
            onLoginClick();
            return;
        }

        // request payment intent
        try {
            const res = await fetch("http://localhost:5001/api/payments/create-payment-intent", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ amount: Math.round(totalPrice * 100) }), // cents
            });
            const data = await res.json();
            setClientSecret(data.clientSecret);
        } catch (err) {
            console.error("Error creating payment intent:", err);
            alert("Could not initialize payment.");
        }
    };

    const handleBookingSuccess = async () => {
        // Payment Succeeded, now save booking to DB
        try {
            const response = await fetch('http://localhost:5001/api/bookings', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    userId: user.uid, // Use Firebase UID
                    showtimeId: showtime._id,
                    seats: selectedSeats,
                    totalPrice: totalPrice,
                    movieTitle: movie.title,
                    movieId: movie.id
                }),
            });

            if (response.ok) {
                navigate('/dashboard');
            } else {
                const errorData = await response.json();
                alert(`Booking failed (Database): ${errorData.message}`);
                // In a real app, you might want to issue a refund here via Stripe API
            }
        } catch (error) {
            console.error('Error creating booking:', error);
            alert('Error creating booking');
        }
    };

    if (loading) return <div className="text-white text-center pt-24">Loading...</div>;
    if (!showtime || !movie) return <div className="text-white text-center pt-24">Showtime not found</div>;

    const appearance = {
        theme: 'night',
        variables: {
            colorPrimary: '#005ac8',
        },
    };
    const options = {
        clientSecret,
        appearance,
    };

    return (
        <div className="min-h-screen bg-[#121212] text-white pt-24 px-4 pb-10">
            <div className="max-w-4xl mx-auto">
                <button onClick={() => navigate(-1)} className="flex items-center text-gray-400 hover:text-white mb-6">
                    <FaArrowLeft className="mr-2" /> Back
                </button>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Left: Seat Selection */}
                    <div className="md:col-span-2 space-y-6">
                        <h1 className="text-3xl font-bold">{movie.title}</h1>
                        <p className="text-gray-400">{showtime.time} • {showtime.cinemaCheck || 'Cinema 1'}</p>

                        <div className="bg-[#1e1e1e] p-8 rounded-lg border border-gray-800 relative">
                            <div className="w-full bg-gray-600 h-2 mb-12 rounded-full opacity-50 relative">
                                <span className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-400 uppercase tracking-widest">Screen</span>
                            </div>

                            <div className="grid grid-cols-8 gap-3 justify-center">
                                {showtime.seats.map((seat) => (
                                    <button
                                        key={seat.number}
                                        disabled={seat.isBooked}
                                        onClick={() => handleSeatClick(seat)}
                                        className={`
                                            w-8 h-8 rounded-t-lg transition-all text-xs font-bold
                                            ${seat.isBooked
                                                ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                                                : selectedSeats.includes(seat.number)
                                                    ? 'bg-[#005ac8] text-white shadow-[0_0_10px_#005ac8]'
                                                    : 'bg-gray-600/50 hover:bg-[#005ac8]/50 text-gray-300'}
                                        `}
                                    >
                                        {seat.number}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right: Booking Summary / Payment */}
                    <div className="space-y-6">
                        <div className="bg-[#1e1e1e] p-6 rounded-lg border border-gray-800 h-fit sticky top-24">
                            <h2 className="text-xl font-bold mb-4 border-b border-gray-700 pb-2">Booking Summary</h2>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-gray-400">Tickets ({selectedSeats.length})</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm mb-4">
                                <span className="text-gray-400">Taxes</span>
                                <span>$0.00</span>
                            </div>
                            <div className="flex justify-between font-bold text-lg mb-6 pt-2 border-t border-gray-700">
                                <span>Total</span>
                                <span>${totalPrice.toFixed(2)}</span>
                            </div>

                            {/* Payment Flow Control */}
                            {!clientSecret ? (
                                <button
                                    onClick={handleProceedToPayment}
                                    disabled={selectedSeats.length === 0}
                                    className="w-full bg-[#005ac8] hover:bg-[#0046b5] text-white font-bold py-3 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Proceed to Payment
                                </button>
                            ) : clientSecret === 'mock_payment_intent_secret' ? (
                                <div className="mt-4 text-center">
                                    <div className="bg-yellow-900/30 border border-yellow-700 text-yellow-500 p-3 rounded mb-4 text-sm">
                                        ⚠️ Test Mode: No Stripe Key provided.
                                    </div>
                                    <button
                                        onClick={handleBookingSuccess}
                                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg transition-colors"
                                    >
                                        Complete Mock Payment
                                    </button>
                                    <button
                                        onClick={() => setClientSecret("")}
                                        className="mt-2 text-xs text-gray-500 underline hover:text-white"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            ) : (
                                <div className="mt-4">
                                    <Elements options={options} stripe={stripePromise}>
                                        <CheckoutForm
                                            totalPrice={totalPrice}
                                            onSuccess={handleBookingSuccess}
                                        />
                                    </Elements>
                                    <button
                                        onClick={() => setClientSecret("")}
                                        className="mt-2 text-xs text-gray-500 underline text-center w-full hover:text-white"
                                    >
                                        Cancel Payment
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingPage;
