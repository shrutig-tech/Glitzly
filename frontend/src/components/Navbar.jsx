import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HiMenu, HiX, HiUser, HiLogout, HiViewGrid, HiCalendar } from 'react-icons/hi';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
    setShowDropdown(false);
  };

  const navBg = scrolled || !isHome
    ? 'bg-white/80 backdrop-blur-xl border-b border-gray-100/80 shadow-sm shadow-gray-100/50'
    : 'bg-transparent border-b border-transparent';

  const textColor = scrolled || !isHome ? 'text-gray-700' : 'text-gray-200';
  const logoColor = scrolled || !isHome
    ? 'bg-gradient-to-r from-brand-600 to-pink-500 bg-clip-text text-transparent'
    : 'text-white';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-brand-500/20 group-hover:shadow-brand-500/40 transition-shadow duration-300 group-hover:scale-105 transform">
              <span className="text-white font-bold text-lg">G</span>
            </div>
            <span className={`text-2xl font-bold transition-colors duration-300 ${logoColor}`}>
              Glitzly
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1">
            <Link to="/search"
              className={`${textColor} hover:text-brand-500 font-medium transition-all duration-300 px-4 py-2 rounded-xl hover:bg-brand-50/80`}>
              Explore Salons
            </Link>
            {user ? (
              <div className="relative ml-2">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center space-x-2.5 bg-gradient-to-r from-brand-50 to-pink-50 text-brand-700 pl-2 pr-4 py-1.5 rounded-full hover:from-brand-100 hover:to-pink-100 transition-all duration-300 border border-brand-100/50"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-brand-400 to-pink-400 rounded-full flex items-center justify-center shadow-sm">
                    <span className="text-white font-semibold text-sm">
                      {user.name?.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="font-medium text-sm">{user.name?.split(' ')[0]}</span>
                </button>
                {showDropdown && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)} />
                    <div className="absolute right-0 mt-2 w-60 bg-white/95 backdrop-blur-xl rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100/80 py-2 z-50 animate-fadeIn">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="font-semibold text-gray-800">{user.name}</p>
                        <p className="text-sm text-gray-400">{user.email}</p>
                      </div>
                      <Link to="/my-bookings" onClick={() => setShowDropdown(false)}
                        className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-brand-50 hover:text-brand-600 transition-colors">
                        <HiCalendar className="w-4 h-4" /><span className="text-sm">My Bookings</span>
                      </Link>
                      {user.role === 'owner' && (
                        <Link to="/dashboard" onClick={() => setShowDropdown(false)}
                          className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-brand-50 hover:text-brand-600 transition-colors">
                          <HiViewGrid className="w-4 h-4" /><span className="text-sm">Salon Dashboard</span>
                        </Link>
                      )}
                      {user.role === 'admin' && (
                        <Link to="/admin" onClick={() => setShowDropdown(false)}
                          className="flex items-center space-x-3 px-4 py-3 text-gray-600 hover:bg-brand-50 hover:text-brand-600 transition-colors">
                          <HiViewGrid className="w-4 h-4" /><span className="text-sm">🛡️ Admin Panel</span>
                        </Link>
                      )}
                      <div className="border-t border-gray-100 mt-1 pt-1">
                        <button onClick={handleLogout}
                          className="flex items-center space-x-3 px-4 py-3 text-red-500 hover:bg-red-50 w-full transition-colors">
                          <HiLogout className="w-4 h-4" /><span className="text-sm">Logout</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="flex items-center space-x-3 ml-2">
                <Link to="/login" className={`${textColor} hover:text-brand-500 font-medium transition-colors px-4 py-2`}>
                  Log in
                </Link>
                <Link to="/register"
                  className="bg-gradient-to-r from-brand-500 to-pink-500 text-white text-sm font-semibold py-2.5 px-5 rounded-xl hover:from-brand-600 hover:to-pink-600 transition-all shadow-lg shadow-brand-200/50 hover:shadow-brand-300/50 hover:-translate-y-0.5 active:scale-[0.97]">
                  Sign up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setIsOpen(!isOpen)}
            className={`md:hidden p-2 rounded-xl transition-colors ${scrolled || !isHome ? 'hover:bg-gray-100 text-gray-700' : 'hover:bg-white/10 text-white'}`}>
            {isOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-gray-100/50 animate-fadeIn bg-white/95 backdrop-blur-xl -mx-4 px-4 rounded-b-2xl shadow-lg">
            <Link to="/search" onClick={() => setIsOpen(false)}
              className="block px-4 py-3 text-gray-700 hover:bg-brand-50 hover:text-brand-600 rounded-xl transition-colors">
              Explore Salons
            </Link>
            {user ? (
              <>
                <Link to="/my-bookings" onClick={() => setIsOpen(false)}
                  className="block px-4 py-3 text-gray-700 hover:bg-brand-50 hover:text-brand-600 rounded-xl transition-colors">
                  My Bookings
                </Link>
                {user.role === 'owner' && (
                  <Link to="/dashboard" onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-gray-700 hover:bg-brand-50 hover:text-brand-600 rounded-xl transition-colors">
                    Salon Dashboard
                  </Link>
                )}
                {user.role === 'admin' && (
                  <Link to="/admin" onClick={() => setIsOpen(false)}
                    className="block px-4 py-3 text-gray-700 hover:bg-brand-50 hover:text-brand-600 rounded-xl transition-colors">
                    🛡️ Admin Panel
                  </Link>
                )}
                <button onClick={() => { handleLogout(); setIsOpen(false); }}
                  className="block w-full text-left px-4 py-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors">
                  Logout
                </button>
              </>
            ) : (
              <div className="flex flex-col space-y-2 px-4 pt-3">
                <Link to="/login" onClick={() => setIsOpen(false)} className="btn-secondary text-center text-sm">
                  Log in
                </Link>
                <Link to="/register" onClick={() => setIsOpen(false)} className="btn-primary text-center text-sm">
                  Sign up
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
