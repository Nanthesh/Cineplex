import React, { useState } from 'react';
import { FaTicketAlt, FaSearch, FaUser, FaGlobe, FaTimes } from 'react-icons/fa';
import { MdOutlineLocalMovies } from "react-icons/md";

const Navbar = ({ onLoginClick }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        "What's On", "Premium Experiences", "Gaming", "CineClub",
        "Food & Drink", "Deals", "Parties & Groups", "Gift Cards"
    ];

    return (
        <nav className="bg-[#0a0a0a] text-white fixed w-full top-0 z-40 border-b border-gray-800 transition-all duration-300">
            <div className="max-w-7xl mx-auto flex items-center justify-between py-4 px-6">
                {/* Left: Menu */}
                <div className="flex items-center space-x-4">
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="flex items-center text-sm font-medium hover:text-gray-300 focus:outline-none"
                    >
                        {isMenuOpen ? (
                            <FaTimes className="w-6 h-6 mr-2 text-blue-500" />
                        ) : (
                            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                        )}
                        {/* Hide text on mobile if needed, but reference shows no text or just icon? 
                            Reference image shows 'X' icon on left, no text 'Menu'. 
                            Original code had 'Menu' text. 
                            I will keep 'Menu' text for closed state, remove for open state if strict to image, 
                            but image only shows open state. 
                            Let's keep text for usability unless requested otherwise. 
                            Wait, the image shows just the blue X on the left. NO "Menu" text visible in the reference image for the open state.
                            The closed state usually has "Menu". 
                            I'll hide "Menu" text when open.
                        */}
                        {!isMenuOpen && "Menu"}
                    </button>
                </div>

                {/* Center: Logo */}
                <div className="flex-1 flex justify-center">
                    <h1 className="text-2xl md:text-3xl font-extrabold tracking-widest text-[#FFD700] flex items-center gap-2 italic">
                        <MdOutlineLocalMovies size={32} />
                        CINEPLEX
                    </h1>
                </div>

                {/* Right: Icons */}
                <div className="flex items-center space-x-6 text-sm font-medium">
                    <a href="#" className="flex items-center hover:text-blue-400 gap-2">
                        <FaTicketAlt /> Tickets
                    </a>
                    <a href="#" className="flex items-center hover:text-blue-400 gap-2">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                        Theatres
                    </a>
                    <form onSubmit={(e) => {
                        e.preventDefault();
                        const term = e.target.search.value;
                        if (term.trim()) {
                            window.location.href = `/?search=${term}`;
                        }
                    }} className="relative flex items-center">
                        <FaSearch className="absolute left-3 text-gray-400" />
                        <input
                            type="text"
                            name="search"
                            placeholder="Search movies..."
                            className="bg-gray-800 text-white rounded-full pl-10 pr-4 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm w-32 md:w-48 transition-all"
                        />
                    </form>
                    <button onClick={onLoginClick} className="flex items-center hover:text-blue-400 gap-2">
                        <FaUser /> Account
                    </button>
                    <button className="flex items-center hover:text-blue-400 gap-1 border border-gray-600 rounded-full px-2 py-0.5 text-xs">
                        <FaGlobe /> EN
                    </button>
                </div>
            </div>

            {/* Expandable Menu */}
            {isMenuOpen && (
                <div className="bg-[#0a0a0a] border-t border-gray-800 animate-fadeIn">
                    <div className="max-w-7xl mx-auto py-4 px-6">
                        <ul className="flex flex-wrap gap-6 text-sm font-medium text-gray-300">
                            {navLinks.map((link) => (
                                <li key={link}>
                                    <a href="#" className="hover:text-white transition-colors">{link}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
