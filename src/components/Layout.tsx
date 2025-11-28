import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, Home, Star } from 'lucide-react';
import { playSound } from '../utils/sound';

export const Layout = ({ children }: { children: React.ReactNode }) => {
  const { isAuthenticated, logout, userEmail } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    playSound('slide');
    logout();
    navigate('/');
  };

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup';

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 to-indigo-200 font-sans text-slate-800 overflow-x-hidden">
      {/* Navigation Bar */}
      <nav className="p-4 flex justify-between items-center max-w-6xl mx-auto">
        <Link to="/" className="flex items-center gap-2 group" onClick={() => playSound('pop')}>
          <div className="bg-white p-2 rounded-full shadow-md group-hover:rotate-12 transition-transform">
            <Star className="text-yellow-400 w-8 h-8 fill-current" />
          </div>
          <span className="text-2xl font-black text-white drop-shadow-md tracking-wide">
            AlphaFun
          </span>
        </Link>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <span className="hidden md:block text-white font-bold bg-white/20 px-4 py-1 rounded-full">
                Hi, {userEmail?.split('@')[0]}!
              </span>
              <button 
                onClick={handleLogout}
                className="bg-white/90 hover:bg-white p-2 rounded-full text-indigo-600 shadow-md transition-all hover:scale-110"
                title="Logout"
              >
                <LogOut size={24} />
              </button>
            </>
          ) : (
            !isAuthPage && (
              <Link to="/login" onClick={() => playSound('pop')}>
                <span className="bg-white text-indigo-600 px-6 py-2 rounded-full font-bold shadow-md hover:bg-indigo-50 transition-all">
                  Login
                </span>
              </Link>
            )
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {children}
      </main>

      {/* Footer */}
      <footer className="text-center text-white/80 py-8 mt-auto">
        <p>© 2025 AlphaFun - Learning made magical ✨</p>
      </footer>
    </div>
  );
};
