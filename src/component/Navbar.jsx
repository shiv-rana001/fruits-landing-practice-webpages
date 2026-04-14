import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import '../navbar.css'

const Navbar = () => {
  const location = useLocation();
  const isShopPage = location.pathname === "/shop";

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
      </div>
    </nav>
  )
}

export default Navbar