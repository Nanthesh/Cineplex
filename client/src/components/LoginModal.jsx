import React, { useState } from 'react';
import { FaFacebookF, FaWindows, FaTimes } from 'react-icons/fa';
import { auth, googleProvider } from '../firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';

const LoginModal = ({ isOpen, onClose }) => {
    const [isSignUp, setIsSignUp] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        try {
            if (isSignUp) {
                await createUserWithEmailAndPassword(auth, email, password);
                alert('Account created successfully!');
            } else {
                await signInWithEmailAndPassword(auth, email, password);
                alert('Logged in successfully!');
            }
            onClose();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            {/* Modal Content */}
            <div className="relative bg-white rounded-lg shadow-2xl w-full max-w-[850px] overflow-hidden flex flex-col md:flex-row min-h-[500px] animate-[fadeIn_0.3s_ease-out]">

                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 text-gray-500 hover:text-gray-800 bg-white/50 rounded-full p-2 md:text-white md:bg-black/20 md:hover:bg-black/40 transition-colors"
                >
                    <FaTimes size={20} />
                </button>

                {/* Left Side: Form */}
                <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                    <h2 className="text-3xl font-bold text-gray-900 mb-2">{isSignUp ? 'Sign Up' : 'Log In'}</h2>
                    <p className="text-sm text-gray-600 mb-8">
                        {isSignUp ? 'Already have an account?' : "Don't have an account?"} <button onClick={() => setIsSignUp(!isSignUp)} className="text-blue-600 underline font-semibold">{isSignUp ? 'Log In' : 'Sign Up'}</button>
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {error && <p className="text-red-500 text-sm">{error}</p>}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Email*</label>
                            <input
                                type="email"
                                placeholder="Enter Email*"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-400 rounded-sm focus:outline-none focus:border-blue-600 placeholder-gray-500 text-gray-900"
                                required
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Password*</label>
                            <input
                                type="password"
                                placeholder="Enter Password*"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-400 rounded-sm focus:outline-none focus:border-blue-600 placeholder-gray-500 text-gray-900"
                                required
                            />
                        </div>

                        <div className="flex items-center">
                            <input
                                id="keep-logged-in"
                                type="checkbox"
                                className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                            />
                            <label htmlFor="keep-logged-in" className="ml-2 text-sm font-bold text-gray-800">
                                Keep Me Logged In
                            </label>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-[#0046b5] hover:bg-[#003da1] text-white font-bold py-3.5 px-4 rounded-sm transition-colors text-sm tracking-wide"
                        >
                            {isSignUp ? 'SIGN UP >' : 'LOG IN >'}
                        </button>

                        {!isSignUp && (
                            <div className="text-center pt-2">
                                <a href="#" className="text-sm text-gray-600 underline hover:text-gray-900 font-medium">Forgot your password?</a>
                            </div>
                        )}
                    </form>
                </div>

                {/* Middle Separator "OR" */}
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                    <div className="bg-white rounded-full w-10 h-10 flex items-center justify-center shadow-md text-gray-500 font-bold text-sm border border-gray-200">
                        or
                    </div>
                </div>

                {/* Right Side: Social Media / Image */}
                <div className="w-full md:w-1/2 bg-gray-100 relative items-center justify-center flex flex-col p-8 md:p-12 overflow-hidden">
                    {/* Background Image Overlay */}
                    <div className="absolute inset-0 z-0">
                        <img src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=2525&auto=format&fit=crop" alt="Movies Background" className="w-full h-full object-cover opacity-60 md:opacity-100 filter brightness-75" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent md:bg-black/40"></div>
                    </div>

                    <div className="relative z-10 w-full max-w-xs space-y-4 mt-auto md:mt-0">
                        <h3 className="text-white text-center font-bold mb-6 text-shadow md:hidden">Social Login</h3>

                        <button className="w-full flex items-center justify-start px-4 py-3 bg-black/40 hover:bg-black/60 border border-gray-500 rounded text-white transition-colors">
                            <FaFacebookF className="text-xl mr-3" />
                            <span className="font-medium">Facebook</span>
                        </button>

                        <button
                            onClick={async () => {
                                try {
                                    await signInWithPopup(auth, googleProvider);
                                    alert('Logged in with Google!');
                                    onClose();
                                } catch (err) {
                                    alert(err.message);
                                }
                            }}
                            className="w-full flex items-center justify-start px-4 py-3 bg-white hover:bg-gray-100 border border-gray-300 rounded text-gray-800 transition-colors"
                        >
                            <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5 mr-3" />
                            <span className="font-medium">Sign in with Google</span>
                        </button>

                        <button className="w-full flex items-center justify-start px-4 py-3 bg-black/40 hover:bg-black/60 border border-gray-500 rounded text-white transition-colors">
                            <FaWindows className="text-xl mr-3" />
                            <span className="font-medium">Windows</span>
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default LoginModal;
