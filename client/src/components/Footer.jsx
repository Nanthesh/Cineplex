import React from 'react';


const Footer = () => {
    return (
        <footer className="bg-[#0a0a0a] text-white pt-16 pb-8 border-t border-gray-800 mt-auto">
            <div className="max-w-7xl mx-auto px-6">

                {/* Top Section: Links */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">

                    {/* Column 1 */}
                    <div>
                        <h3 className="text-sm font-bold mb-6 text-gray-300 uppercase tracking-widest">More at Cineplex</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">E-Gift Cards</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Help Centre</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Careers at Cineplex</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Cineplex Digital Media</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Advertising Opportunities</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Gift Cards</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Download our App</a></li>
                        </ul>
                    </div>

                    {/* Column 2 */}
                    <div>
                        <h3 className="text-sm font-bold mb-6 text-gray-300 uppercase tracking-widest">Corporate Information</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Corporate Products</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Corporate Sales & Rentals</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Corporate Information</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Press Room</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Investor Relations</a></li>
                        </ul>
                    </div>

                    {/* Column 3 */}
                    <div>
                        <h3 className="text-sm font-bold mb-6 text-gray-300 uppercase tracking-widest">Theatre Information</h3>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><a href="#" className="hover:text-white transition-colors">Find a Theatre</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Food and Drink</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Book a party</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Stars and Strollers</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Accessibility</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Access 2 Program</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Corporate Meetings & Screenings</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">School Events & Screenings</a></li>
                            <li><a href="#" className="hover:text-white transition-colors">Guest Code of Conduct</a></li>
                        </ul>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 mb-8"></div>

                {/* Bottom Section */}
                <div className="flex flex-col items-center justify-center space-y-6">
                    {/* Logo */}
                    <div className="tracking-widest text-[#FFD700] flex items-center gap-1 italic text-2xl font-extrabold">
                        {/* Use same logo style (or image if preferred, but styled text is robust) */}
                        <svg className="w-8 h-8 text-[#FFD700]" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z" /></svg>
                        CINEPLEX
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap justify-center gap-6 text-xs text-gray-500 font-medium">
                        <span className="hover:text-gray-300 cursor-pointer">TSX:CGX</span>
                        <a href="#" className="hover:text-gray-300">Privacy Policy</a>
                        <a href="#" className="hover:text-gray-300">Terms of Use</a>
                        <a href="#" className="hover:text-gray-300">Cookie Settings</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
