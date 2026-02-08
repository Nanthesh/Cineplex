import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaTrash, FaEdit, FaPlus } from 'react-icons/fa';

const AdminDashboard = ({ user }) => {
    const [movies, setMovies] = useState([]);
    const [bookings, setBookings] = useState([]);
    const [activeTab, setActiveTab] = useState('movies');
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        image: '',
        genre: '',
        description: '',
        duration: '',
        rating: ''
    });
    const [editingId, setEditingId] = useState(null);
    const navigate = useNavigate();

    // Check Admin Access
    useEffect(() => {
        if (!user || user.email !== 'nanthesh26kannan@gmail.com') {
            navigate('/');
        } else {
            fetchMovies();
            fetchBookings();
        }
    }, [user, navigate]);

    const fetchMovies = async () => {
        try {
            const res = await fetch('http://localhost:5001/api/movies');
            const data = await res.json();
            setMovies(data);
        } catch (err) {
            console.error('Error fetching movies:', err);
        }
    };

    const fetchBookings = async () => {
        try {
            const res = await fetch('http://localhost:5001/api/bookings', {
                headers: { 'x-user-email': user.email }
            });
            const data = await res.json();
            if (Array.isArray(data)) setBookings(data);
        } catch (err) {
            console.error('Error fetching bookings:', err);
        }
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const url = editingId
            ? `http://localhost:5001/api/movies/${editingId}`
            : 'http://localhost:5001/api/movies';

        const method = editingId ? 'PUT' : 'POST';

        try {
            const res = await fetch(url, {
                method: method,
                headers: {
                    'Content-Type': 'application/json',
                    'x-user-email': user.email // Auth Header
                },
                body: JSON.stringify(formData)
            });

            if (res.ok) {
                alert(editingId ? 'Movie Updated!' : 'Movie Added!');
                setIsFormOpen(false);
                setEditingId(null);
                setFormData({
                    title: '',
                    image: '',
                    genre: '',
                    description: '',
                    duration: '',
                    rating: ''
                });
                fetchMovies();
            } else {
                const error = await res.json();
                alert('Error: ' + error.message);
            }
        } catch (err) {
            console.error('Error saving movie:', err);
            alert('Error saving movie');
        }
    };

    const handleEdit = (movie) => {
        setFormData({
            title: movie.title,
            image: movie.image,
            genre: movie.genre || '',
            description: movie.description || '',
            duration: movie.duration || '',
            rating: movie.rating || ''
        });
        setEditingId(movie.id);
        setIsFormOpen(true);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this movie?')) return;

        try {
            const res = await fetch(`http://localhost:5001/api/movies/${id}`, {
                method: 'DELETE',
                headers: {
                    'x-user-email': user.email
                }
            });

            if (res.ok) {
                fetchMovies();
            } else {
                alert('Error deleting movie');
            }
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen bg-[#121212] text-white p-8 pt-24">
            <div className="max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                    <div className="flex gap-4">
                        <button
                            onClick={() => setActiveTab('movies')}
                            className={`px-4 py-2 rounded ${activeTab === 'movies' ? 'bg-blue-600' : 'bg-gray-800'}`}
                        >
                            Movies
                        </button>
                        <button
                            onClick={() => setActiveTab('bookings')}
                            className={`px-4 py-2 rounded ${activeTab === 'bookings' ? 'bg-blue-600' : 'bg-gray-800'}`}
                        >
                            Bookings
                        </button>
                    </div>
                </div>

                {activeTab === 'movies' && (
                    <>
                        <div className="flex justify-end mb-4">
                            <button
                                onClick={() => {
                                    setEditingId(null);
                                    setFormData({ title: '', image: '', genre: '', description: '', duration: '', rating: '' });
                                    setIsFormOpen(true);
                                }}
                                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded flex items-center gap-2"
                            >
                                <FaPlus /> Add Movie
                            </button>
                        </div>
                        {/* Movie List */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {movies.map(movie => (
                                <div key={movie.id} className="bg-[#1e1e1e] rounded-lg overflow-hidden flex shadow-lg border border-gray-800">
                                    <img src={movie.image} alt={movie.title} className="w-32 h-48 object-cover" />
                                    <div className="p-4 flex-1 flex flex-col justify-between">
                                        <div>
                                            <h3 className="text-xl font-bold mb-1">{movie.title}</h3>
                                            <p className="text-gray-400 text-sm">{movie.genre}</p>
                                            <p className="text-gray-500 text-xs mt-2">{movie.duration} | {movie.rating}</p>
                                        </div>
                                        <div className="flex gap-2 mt-4">
                                            <button
                                                onClick={() => handleEdit(movie)}
                                                className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded text-sm flex items-center gap-1"
                                            >
                                                <FaEdit /> Edit
                                            </button>
                                            <button
                                                onClick={() => handleDelete(movie.id)}
                                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded text-sm flex items-center gap-1"
                                            >
                                                <FaTrash /> Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </>
                )}

                {activeTab === 'bookings' && (
                    <div className="bg-[#1e1e1e] rounded-lg overflow-hidden border border-gray-800">
                        <table className="w-full text-left">
                            <thead className="bg-gray-800 text-gray-400">
                                <tr>
                                    <th className="p-4">ID</th>
                                    <th className="p-4">User</th>
                                    <th className="p-4">Movie</th>
                                    <th className="p-4">Seats</th>
                                    <th className="p-4">Total</th>
                                    <th className="p-4">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-800">
                                {bookings.map(booking => (
                                    <tr key={booking._id} className="hover:bg-gray-800/50">
                                        <td className="p-4 font-mono text-sm text-gray-500">{booking._id.substring(0, 8)}...</td>
                                        <td className="p-4">{booking.userId}</td>
                                        <td className="p-4 font-bold">{booking.movieTitle}</td>
                                        <td className="p-4">{booking.seats.join(', ')}</td>
                                        <td className="p-4 text-green-400">${booking.totalPrice.toFixed(2)}</td>
                                        <td className="p-4 text-gray-400">{new Date(booking.createdAt).toLocaleDateString()}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        {bookings.length === 0 && <p className="p-8 text-center text-gray-500">No bookings found.</p>}
                    </div>
                )}

                {/* Modal Form */}
                {isFormOpen && (
                    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
                        <div className="bg-[#1e1e1e] p-8 rounded-lg w-full max-w-lg border border-gray-700">
                            <h2 className="text-2xl font-bold mb-6">{editingId ? 'Edit Movie' : 'Add New Movie'}</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm mb-1">Title</label>
                                    <input name="title" value={formData.title} onChange={handleInputChange} className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2" required />
                                </div>
                                <div>
                                    <label className="block text-sm mb-1">Image URL</label>
                                    <input name="image" value={formData.image} onChange={handleInputChange} className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2" required />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm mb-1">Genre</label>
                                        <select name="genre" value={formData.genre} onChange={handleInputChange} className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2">
                                            <option value="">Select Genre</option>
                                            <option value="Action">Action</option>
                                            <option value="Sci-Fi">Sci-Fi</option>
                                            <option value="Drama">Drama</option>
                                            <option value="Horror">Horror</option>
                                            <option value="Comedy">Comedy</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm mb-1">Rating</label>
                                        <input name="rating" value={formData.rating} onChange={handleInputChange} className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2" placeholder="e.g. PG-13" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm mb-1">Duration</label>
                                    <input name="duration" value={formData.duration} onChange={handleInputChange} className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2" placeholder="e.g. 2h 15m" />
                                </div>
                                <div>
                                    <label className="block text-sm mb-1">Description</label>
                                    <textarea name="description" value={formData.description} onChange={handleInputChange} className="w-full bg-gray-800 border border-gray-600 rounded px-3 py-2 h-24"></textarea>
                                </div>
                                <div className="flex gap-4 pt-4">
                                    <button type="button" onClick={() => setIsFormOpen(false)} className="flex-1 bg-gray-600 hover:bg-gray-700 py-2 rounded">Cancel</button>
                                    <button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700 py-2 rounded">{editingId ? 'Update' : 'Create'}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminDashboard;
