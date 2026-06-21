import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { totalItems }   = useCart();
  const navigate         = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); setMenuOpen(false); };

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand" onClick={() => setMenuOpen(false)}>🛍️ ShopEasy</Link>

      <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
        {menuOpen ? '✕' : '☰'}
      </button>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        <Link to="/products" onClick={() => setMenuOpen(false)}>Products</Link>

        <Link to="/cart" className="cart-link" onClick={() => setMenuOpen(false)}>
          🛒 Cart {totalItems > 0 && <span className="badge">{totalItems}</span>}
        </Link>

        {user ? (
          <>
            <Link to="/orders" onClick={() => setMenuOpen(false)}>My Orders</Link>
            {user.role === 'admin' && (
              <Link to="/admin" className="admin-link" onClick={() => setMenuOpen(false)}>⚙ Admin</Link>
            )}
            <span className="nav-user">Hi, {user.name.split(' ')[0]}</span>
            <button className="btn-logout" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" onClick={() => setMenuOpen(false)}>Login</Link>
            <Link to="/register" className="btn-register" onClick={() => setMenuOpen(false)}>Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
