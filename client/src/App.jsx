import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth'; // Import Firebase auth listener
import { auth } from './firebase'; // Import auth instance
import Navbar from './components/Navbar';
import LoginModal from './components/LoginModal';
import Home from './pages/Home';
import MoviePage from './pages/MoviePage';
import BookingPage from './pages/BookingPage';
import Dashboard from './pages/Dashboard';
import AdminDashboard from './pages/AdminDashboard';
import AccountSidebar from './components/AccountSidebar';
import Footer from './components/Footer';

function App() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [user, setUser] = useState(null); // User state
  const [authLoading, setAuthLoading] = useState(true); // Auth loading state

  // Listen for auth changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (authLoading) {
    return <div className="min-h-screen bg-black text-white flex items-center justify-center">Loading...</div>;
  }

  return (
    <Router>
      <div className="bg-[#121212] min-h-screen font-sans text-white">
        <Navbar
          onLoginClick={() => user ? setIsAccountOpen(true) : setIsLoginOpen(true)}
          user={user}
        />

        <div className="pt-20">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movie/:id" element={<MoviePage />} />
            <Route
              path="/booking/:id"
              element={
                <BookingPage
                  user={user}
                  onLoginClick={() => setIsLoginOpen(true)}
                />
              }
            />
            <Route path="/dashboard" element={<Dashboard user={user} />} />
            <Route path="/admin" element={<AdminDashboard user={user} />} />
          </Routes>
        </div>
        {/* ... */}

        <AccountSidebar
          isOpen={isAccountOpen}
          onClose={() => setIsAccountOpen(false)}
          onLoginClick={() => setIsLoginOpen(true)}
          user={user} // Pass user to sidebar
        />
        <Footer />
        <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
      </div>
    </Router>
  );
}

export default App;
