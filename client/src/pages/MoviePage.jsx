import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const MoviePage = () => {
    const { id } = useParams();
    const [movie, setMovie] = useState(null);
    const [showtimes, setShowtimes] = useState([]); // State for showtimes
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch Movie Details
        const fetchMovie = fetch(`http://localhost:5001/api/movies/${id}`).then(res => res.json());
        // Fetch Showtimes
        const fetchShowtimes = fetch(`http://localhost:5001/api/showtimes/movie/${id}`).then(res => res.json());

        Promise.all([fetchMovie, fetchShowtimes])
            .then(([movieData, showtimesData]) => {
                setMovie(movieData);
                setShowtimes(showtimesData);
                setLoading(false);
            })
            .catch(err => {
                console.error('Error fetching data:', err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;
    }

    if (!movie) {
        return <div className="min-h-screen bg-black text-white flex items-center justify-center">Movie not found</div>;
    }

    return (
        <div className="min-h-screen bg-[#121212] text-white">
            {/* Hero Section */}
            <div className="relative h-[50vh] w-full overflow-hidden">
                <img src={movie.image} alt={movie.title} className="w-full h-full object-cover opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-transparent to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-8 max-w-7xl mx-auto w-full">
                    <h1 className="text-5xl font-extrabold mb-4">{movie.title}</h1>
                    <div className="flex gap-4 text-sm font-bold text-gray-300">
                        <span className="border border-gray-500 px-2 py-1 rounded">PG-13</span>
                        <span>2h 15m</span>
                        <span>Action, Adventure</span>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-12">
                <div className="md:col-span-2">
                    <h2 className="text-2xl font-bold mb-4">Synopsis</h2>
                    <p className="text-gray-400 mb-8 leading-relaxed">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>

                    <h2 className="text-2xl font-bold mb-4">Cast & Crew</h2>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="bg-[#1e1e1e] p-4 rounded-lg">
                                <div className="w-16 h-16 bg-gray-700 rounded-full mb-3"></div>
                                <div className="font-bold text-sm">Actor Name</div>
                                <div className="text-xs text-gray-500">Character</div>
                            </div>
                        ))}
                    </div>
                </div>

                <div>
                    <div className="bg-[#1e1e1e] p-6 rounded-xl sticky top-24">
                        <h3 className="text-xl font-bold mb-4">Showtimes</h3>
                        <div className="space-y-3">
                            {showtimes.length > 0 ? (
                                showtimes.map(showtime => (
                                    <Link
                                        to={`/booking/${showtime._id}`}
                                        key={showtime._id}
                                        className="block w-full text-center bg-[#c8102e] text-white font-bold py-3 rounded hover:bg-red-700 transition"
                                    >
                                        {showtime.time}
                                    </Link>
                                ))
                            ) : (
                                <p className="text-gray-500">No showtimes available.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MoviePage;
