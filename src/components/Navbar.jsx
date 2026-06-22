import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import CartIcon from './CartIcon';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const isLandingPage = location.pathname === '/';

  if (isLandingPage) return null;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">Paradise Nursery</Link>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link to="/" className="navbar-link">Home</Link>
          </li>
          <li className="navbar-item">
            <Link to="/plants" className="navbar-link">Plants</Link>
          </li>
          <li className="navbar-item">
            <Link to="/cart" className="navbar-link">
              <CartIcon />
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
