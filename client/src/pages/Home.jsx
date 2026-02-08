import React from 'react';
import { Link } from 'react-router-dom';

import { useLocation } from 'react-router-dom';

const Home = () => {
    const [movies, setMovies] = React.useState([]);
    const location = useLocation();

    React.useEffect(() => {
        const searchParams = new URLSearchParams(location.search);
        const searchTerm = searchParams.get('search') || '';
        const genre = searchParams.get('genre') || 'All';

        let url = `http://localhost:5001/api/movies?`;
        if (searchTerm) url += `search=${searchTerm}&`;
        if (genre && genre !== 'All') url += `genre=${genre}`;

        fetch(url)
            .then(res => res.json())
            .then(data => setMovies(data))
            .catch(err => console.error('Error fetching movies:', err));
    }, [location.search]);

    const handleGenreClick = (genre) => {
        const searchParams = new URLSearchParams(location.search);
        if (genre === 'All') {
            searchParams.delete('genre');
        } else {
            searchParams.set('genre', genre);
        }
        // Preserve search term if it exists
        window.location.search = searchParams.toString();
    };

    const genres = ['All', 'Action', 'Sci-Fi', 'Drama', 'Horror', 'Comedy'];

    return (
        <>
            {/* Banner Section */}
            <div className="relative w-full h-[500px] mb-12">
                <img
                    src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2525&auto=format&fit=crop"
                    alt="Cinema Banner"
                    className="w-full h-full object-cover brightness-50"
                />
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                    <h1 className="text-5xl font-bold mb-4 drop-shadow-lg">Experience the Magic of Movies</h1>
                    <p className="text-xl text-gray-200 drop-shadow-md">Book your tickets for the latest blockbusters now.</p>
                </div>
            </div>

            {/* Genre Filters */}
            <div className="max-w-7xl mx-auto px-4 mb-8 flex gap-4 overflow-x-auto pb-4">
                {genres.map(g => (
                    <button
                        key={g}
                        onClick={() => handleGenreClick(g)}
                        className={`px-6 py-2 rounded-full border border-gray-600 hover:bg-white hover:text-black transition whitespace-nowrap
                            ${(new URLSearchParams(location.search).get('genre') === g || (!new URLSearchParams(location.search).get('genre') && g === 'All'))
                                ? 'bg-white text-black font-bold'
                                : 'bg-transparent text-gray-300'
                            }`}
                    >
                        {g}
                    </button>
                ))}
            </div>

            {/* Movies Grid Section */}
            <div className="max-w-7xl mx-auto px-6 py-12">
                <h2 className="text-3xl font-bold mb-8 text-white">Movies</h2>

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
                    {movies.map((movie) => (
                        <Link to={`/movie/${movie.id}`} key={movie.id} className="bg-[#1e1e1e] rounded-lg overflow-hidden hover:scale-105 transition-transform duration-300 shadow-lg group cursor-pointer">
                            <div className="relative aspect-[2/3] overflow-hidden">
                                <img src={movie.image} alt={movie.title} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                    <span className="border border-white text-white px-4 py-2 rounded-full font-bold text-sm">View Details</span>
                                </div>
                            </div>
                            <div className="p-4 text-center">
                                <h3 className="font-bold text-sm truncate text-gray-200">{movie.title}</h3>
                                <button className="mt-3 text-blue-400 text-xs font-bold flex items-center justify-center w-full gap-1 uppercase hover:text-white">
                                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
                                    Watch trailer
                                </button>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>

            {/* Promotions Section */}
            <div className="bg-[#121212] py-16 border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                        {/* Card 1: Scene+ */}
                        <div className="bg-[#0f0f0f] rounded-xl overflow-hidden shadow-lg group cursor-pointer hover:shadow-2xl transition-shadow border border-gray-800">
                            <div className="h-48 overflow-hidden relative">
                                <img src="https://images.unsplash.com/photo-1550948537-130a1ce83314?q=80&w=1000&auto=format&fit=crop" alt="Scene+" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center p-4 text-center">
                                    <h3 className="text-3xl font-extrabold text-white mb-1"><span className="text-purple-400">REWARDS</span></h3>
                                    <h3 className="text-3xl font-extrabold text-white mb-2">YOUR WAY.</h3>
                                    <div className="flex items-center gap-1 mt-2">
                                        <span className="text-white font-bold text-lg">Scene</span>
                                        <span className="text-emerald-400 font-bold text-lg">+</span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6">
                                <h4 className="text-white font-bold text-xl mb-2">Unlock more perks with Scene+</h4>
                                <p className="text-gray-400 text-sm mb-6 min-h-[40px]">Earn points towards movie tickets, concessions and more at Cineplex.</p>
                                <a href="#" className="text-blue-500 font-bold text-sm hover:underline flex items-center gap-1">
                                    Learn More <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                </a>
                            </div>
                        </div>

                        {/* Card 2: CineClub */}
                        <div className="bg-[#0f0f0f] rounded-xl overflow-hidden shadow-lg group cursor-pointer hover:shadow-2xl transition-shadow border border-gray-800">
                            <div className="h-48 overflow-hidden relative">
                                <img src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1000&auto=format&fit=crop" alt="CineClub" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                    <div className="flex items-center gap-2">
                                        <span className="text-blue-500 font-bold text-4xl italic">C</span>
                                        <span className="text-yellow-400 font-bold text-4xl">CINECLUB</span>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6">
                                <h4 className="text-white font-bold text-xl mb-2">Save BIG at Cineplex</h4>
                                <p className="text-gray-400 text-sm mb-6 min-h-[40px]">From movie tickets to drinks and snacks, CineClub members save big at Cineplex.</p>
                                <a href="#" className="text-blue-500 font-bold text-sm hover:underline flex items-center gap-1">
                                    Join Now <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                </a>
                            </div>
                        </div>

                        {/* Card 3: Free Refill */}
                        <div className="bg-[#0f0f0f] rounded-xl overflow-hidden shadow-lg group cursor-pointer hover:shadow-2xl transition-shadow border border-gray-800">
                            <div className="h-48 overflow-hidden relative">
                                <img src="https://images.unsplash.com/photo-1578849278619-e73505e9610f?q=80&w=1000&auto=format&fit=crop" alt="Popcorn" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center text-center p-4">
                                    <h3 className="text-yellow-400 font-extrabold text-3xl uppercase drop-shadow-md">FREE REFILL</h3>
                                    <p className="text-white text-xs mt-1 uppercase font-bold tracking-wider">With any large popcorn or large drink</p>
                                </div>
                            </div>
                            <div className="p-6">
                                <h4 className="text-white font-bold text-xl mb-2">Have a free refill on us</h4>
                                <p className="text-gray-400 text-sm mb-6 min-h-[40px]">Enjoy a free refill on any large popcorn or large fountain drink purchase. Some restrictions apply.</p>
                                <a href="#" className="text-blue-500 font-bold text-sm hover:underline flex items-center gap-1">
                                    Learn More <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                </a>
                            </div>
                        </div>

                    </div>
                </div>
            </div>

            {/* Bottom Ad Banner Placeholder */}
            <div className="bg-black py-8 border-t border-gray-800 flex justify-center">
                <div className="w-[728px] h-[90px] bg-gray-800 flex items-center justify-center text-gray-500 text-xs border border-gray-700">
                    ADVERTISEMENT (728x90)
                </div>
            </div>
        </>
    );
};

export default Home;
