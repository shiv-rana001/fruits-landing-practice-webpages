import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../navbar.css'
import { useTheme } from './ThemeContext'

const Navbar = () => {
  const location = useLocation();
  const isShopPage = location.pathname === "/shop";
  const { ThemeData, toggleTheme } = useTheme();
  return (
    <nav className={`nav-container ${isShopPage ? 'white-nav' : ''}`}>
      <div className='nav-logo'>
        <Link to="/" className='logo-link'>Site Name</Link>
      </div>
      <div className='nav-links'>
        <Link to="/article" className='nav-item'>Article</Link>
        <Link to="/shop" className='nav-item'>Shop</Link>
        <Link to="/productdetail" className='nav-item'>Product Details</Link>
        <Link to="/about" className='nav-item'>About</Link>
        <div className="theme-toggle-container">
          <button
            id="theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            style={{ cursor: 'pointer', background: 'none', border: 'none', fontSize: '1.5rem' }}
          >
            {ThemeData === 'light' ? '\u263E' : '\u2600'}
          </button>
        </div>
      </div>

    </nav>
  )
}

export default Navbar