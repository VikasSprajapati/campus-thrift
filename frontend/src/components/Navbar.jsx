import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    toast.success('Logged out');
    navigate('/');
    setMenuOpen(false);
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary-600">
          <span className="text-2xl">👕</span>
          <span>Campus Thrift</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium">
          <Link to="/shop" className={`hover:text-primary-600 transition ${isActive('/shop') ? 'text-primary-600' : 'text-gray-600'}`}>
            Shop
          </Link>
          {user && (
            <>
              <Link to="/favorites" className={`hover:text-primary-600 transition ${isActive('/favorites') ? 'text-primary-600' : 'text-gray-600'}`}>
                ♡ Saved
              </Link>
              <Link to="/add-listing" className="btn-primary text-sm py-1.5 px-4">
                + Sell
              </Link>
              {user.isAdmin && (
                <Link to="/admin" className="text-gray-600 hover:text-primary-600 transition">
                  Admin
                </Link>
              )}
              <div className="relative group">
                <button className="flex items-center gap-2 text-gray-700 hover:text-primary-600">
                  {user.profilePhoto ? (
                    <img src={user.profilePhoto} alt="" className="w-8 h-8 rounded-full object-cover" />
                  ) : (
                    <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-600 flex items-center justify-center font-bold text-sm">
                      {user.name?.[0]?.toUpperCase()}
                    </div>
                  )}
                </button>
                <div className="absolute right-0 top-10 bg-white border border-gray-100 rounded-xl shadow-lg py-2 w-44 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
                  <Link to="/profile" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">My Profile</Link>
                  <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-50">
                    Logout
                  </button>
                </div>
              </div>
            </>
          )}
          {!user && (
            <>
              <Link to="/login" className="text-gray-600 hover:text-primary-600 transition">Login</Link>
              <Link to="/register" className="btn-primary text-sm py-1.5 px-4">Sign Up</Link>
            </>
          )}
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden p-2 text-gray-600" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4 text-sm font-medium">
          <Link to="/shop" onClick={() => setMenuOpen(false)} className="text-gray-700">Shop</Link>
          {user ? (
            <>
              <Link to="/favorites" onClick={() => setMenuOpen(false)} className="text-gray-700">♡ Saved</Link>
              <Link to="/add-listing" onClick={() => setMenuOpen(false)} className="text-gray-700">+ Sell an Item</Link>
              <Link to="/profile" onClick={() => setMenuOpen(false)} className="text-gray-700">My Profile</Link>
              {user.isAdmin && <Link to="/admin" onClick={() => setMenuOpen(false)} className="text-gray-700">Admin Panel</Link>}
              <button onClick={handleLogout} className="text-left text-red-500">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="text-gray-700">Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary text-center">Sign Up</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
