import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // optional, if you have CSS

const Navbar = () => {
  return (
    <div className='navbar-contact'>
      <div className='navbar-left'>
        <p>logo</p>
      </div>

      <div className='navbar-middle'>
        <Link to="/"><p>Home</p></Link>
        <Link to="/about"><p>About</p></Link>
      </div>

      <div className='navbar-right'>
        <Link to="/wishlist"><p>Wishlist</p></Link>
        <Link to="/cart"><p>Cart</p></Link>
      </div>
    </div>
  );
}

export default Navbar;
