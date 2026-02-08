import React from 'react';
import { FaTimes, FaChevronRight } from 'react-icons/fa';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom';

const AccountSidebar = ({ isOpen, onClose, onLoginClick, user }) => {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await signOut(auth);
            onClose();
            navigate('/');
        } catch (error) {
            console.error("Error signing out: ", error);
        }
    };

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 transition-opacity"
                    onClick={onClose}
                ></div>
            )}

            {/* Sidebar */}
            <div className={`fixed top-0 right-0 h-full w-full max-w-sm bg-[#0a0a0a] z-50 transform transition-transform duration-300 ease-in-out border-l border-gray-800 flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>

                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-800">
                    <span className="text-white font-bold text-lg">Account</span>
                    <button onClick={onClose} className="text-gray-400 hover:text-white">
                        <FaTimes size={24} />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 space-y-8">

                    {user ? (
                        // LOGGED IN VIEW
                        <div className="flex flex-col items-center space-y-6 animate-[fadeIn_0.3s_ease-out]">
                            {/* Avatar */}
                            <div className="w-24 h-24 bg-[#005ac8] rounded-full flex items-center justify-center text-3xl font-bold text-white shadow-lg">
                                {user.displayName ? user.displayName.charAt(0).toUpperCase() : (user.email ? user.email.charAt(0).toUpperCase() : 'U')}
                            </div>

                            {/* User Info */}
                            <div className="text-center">
                                <h2 className="text-2xl font-bold text-white">{user.displayName || 'Cinema Lover'}</h2>
                                <p className="text-gray-400 text-sm">{user.email}</p>
                            </div>

                            {/* Menu Items */}
                            <div className="w-full space-y-2 mt-4">
                                {user.email === 'nanthesh26kannan@gmail.com' && (
                                    <div
                                        onClick={() => { onClose(); navigate('/admin'); }}
                                        className="flex justify-between items-center cursor-pointer bg-red-900/20 border border-red-900/50 hover:bg-red-900/40 p-3 rounded-lg transition group mb-2"
                                    >
                                        <div>
                                            <h3 className="font-bold text-red-500 group-hover:text-red-400 transition">Admin Dashboard</h3>
                                            <p className="text-sm text-red-300">Manage Movies & Data</p>
                                        </div>
                                        <FaChevronRight className="text-red-500" />
                                    </div>
                                )}
                                <MenuItem title="Manage Account" subtitle="Profile and payment settings" />
                                <MenuItem title="Deals" subtitle="View your exclusive offers" />
                                <MenuItem title="CineClub" subtitle="Ready to save big at Cineplex?" />

                                <div className="border-t border-gray-800 pt-4 mt-4">
                                    <div className="flex justify-between items-center cursor-pointer hover:bg-gray-800/50 p-3 rounded-lg transition group">
                                        <div>
                                            <h3 className="font-bold text-white group-hover:text-[#FFD700] transition">Scene+</h3>
                                            <p className="text-sm text-gray-400">4987 Scene+ Points</p>
                                        </div>
                                        <FaChevronRight className="text-gray-500 group-hover:text-white" />
                                    </div>
                                </div>
                            </div>

                            {/* Logout Button */}
                            <button
                                onClick={handleLogout}
                                className="w-full mt-auto bg-gray-800 hover:bg-gray-700 text-white font-bold py-3 rounded-lg transition-colors"
                            >
                                LOG OUT
                            </button>
                        </div>
                    ) : (
                        // GUEST VIEW
                        <>
                            <div className="text-center space-y-4">
                                <button
                                    onClick={() => {
                                        onClose();
                                        onLoginClick();
                                    }}
                                    className="w-full bg-[#005ac8] hover:bg-[#0046b5] text-white font-bold py-3 rounded-full transition-colors uppercase tracking-wide"
                                >
                                    Login
                                </button>
                                <p className="text-gray-400 text-sm">
                                    Don't have an account? <span className="text-[#005ac8] font-bold hover:underline cursor-pointer" onClick={() => { onClose(); onLoginClick(); }}>Create one.</span>
                                </p>
                            </div>

                            <hr className="border-gray-800" />

                            {/* Promos */}
                            <div>
                                <p className="text-white text-sm mb-4">Unlock exclusive Cineplex savings</p>
                                <div className="relative group cursor-pointer overflow-hidden rounded-lg bg-yellow-900/20 border border-yellow-700/50 h-32 flex items-center justify-center">
                                    <span className="text-yellow-400 font-bold text-2xl uppercase tracking-wider drop-shadow-md">Deals & Offers</span>
                                </div>
                            </div>

                            <div>
                                <p className="text-white text-sm mb-4">Ready to save big at Cineplex?</p>
                                <div className="relative group cursor-pointer overflow-hidden rounded-lg bg-blue-900/20 border border-blue-700/50 h-32 flex items-center justify-center gap-2">
                                    <span className="text-blue-400 font-bold text-2xl italic">CINE</span>
                                    <span className="text-yellow-400 font-bold text-2xl">CLUB</span>
                                </div>
                            </div>
                        </>
                    )}

                </div>

                {/* Footer Link (Only for Guests) */}
                {!user && (
                    <div className="p-4 border-t border-gray-800 text-center">
                        <a href="#" className="text-xs text-gray-500 hover:text-white flex items-center justify-center gap-1">
                            Sign in for a personalized experience. <FaChevronRight size={10} />
                        </a>
                    </div>
                )}

            </div>
        </>
    );
};

const MenuItem = ({ title, subtitle }) => (
    <div className="flex justify-between items-center cursor-pointer hover:bg-gray-800/50 p-3 rounded-lg transition group">
        <div>
            <h3 className="font-bold text-white group-hover:text-[#005ac8] transition">{title}</h3>
            <p className="text-sm text-gray-400">{subtitle}</p>
        </div>
        <FaChevronRight className="text-gray-500 group-hover:text-white" />
    </div>
);

export default AccountSidebar;
