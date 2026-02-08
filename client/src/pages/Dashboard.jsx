import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = ({ user }) => {
    const [bookings, setBookings] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/'); // Redirect to home if not logged in
        } else {
            fetch(`http://localhost:5001/api/bookings/user/${user.uid}`)
                .then(res => res.json())
                .then(data => {
                    setBookings(data);
                    setLoading(false);
                })
                .catch(err => {
                    console.error('Error fetching bookings:', err);
                    setLoading(false);
                });
        }
    }, [user, navigate]);

    if (!user) return null; // Don't render anything while redirecting

    return (
        <div className="min-h-screen bg-[#121212] text-white p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-12">
                    <h1 className="text-4xl font-bold">My Dashboard</h1>
                    <button
                        onClick={() => navigate('/')}
                        className="bg-gray-800 hover:bg-gray-700 text-white font-bold py-2 px-6 rounded transition"
                    >
                        Back to Home
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* User Profile Card */}
                    <div className="bg-[#1e1e1e] p-6 rounded-xl border border-gray-800 h-fit">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-16 h-16 bg-[#c8102e] rounded-full flex items-center justify-center text-2xl font-bold">
                                {user.email[0].toUpperCase()}
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">{user.email}</h3>
                                <p className="text-sm text-gray-500">Member since 2024</p>
                            </div>
                        </div>
                        <div className="border-t border-gray-700 pt-4">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-gray-400">Scene+ Points</span>
                                <span className="font-bold text-[#FFD700]">1,250</span>
                            </div>
                        </div>
                    </div>

                    {/* Bookings List */}
                    <div className="md:col-span-2">
                        <h2 className="text-2xl font-bold mb-6">Recent Bookings</h2>

                        {loading ? (
                            <p>Loading bookings...</p>
                        ) : bookings.length > 0 ? (
                            <div className="space-y-4">
                                {bookings.map((booking) => (
                                    <div key={booking._id} className="bg-[#1e1e1e] p-6 rounded-xl border border-gray-800 flex flex-col md:flex-row justify-between md:items-center gap-4 hover:border-gray-600 transition">
                                        <div>
                                            <h3 className="font-bold text-xl text-white mb-1">{booking.movieTitle || 'Movie'}</h3>
                                            <p className="text-sm text-gray-400">
                                                {new Date(booking.createdAt).toLocaleDateString()} • {booking.seats.length} Tickets
                                            </p>
                                            <div className="flex gap-2 mt-2">
                                                {booking.seats.map(seat => (
                                                    <span key={seat} className="bg-gray-800 text-xs px-2 py-1 rounded text-gray-300">{seat}</span>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-xl font-bold text-[#c8102e]">${booking.totalPrice.toFixed(2)} CAD</p>
                                            <button className="text-sm text-blue-500 hover:underline mt-1">View Ticket</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-[#1e1e1e] p-8 rounded-xl text-center border border-gray-800">
                                <p className="text-gray-400 mb-4">You haven't made any bookings yet.</p>
                                <button
                                    onClick={() => navigate('/')}
                                    className="bg-[#c8102e] text-white font-bold py-2 px-6 rounded hover:bg-red-700 transition"
                                >
                                    Browse Movies
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
