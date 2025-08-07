import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav>
      <h2>MERN Authentication App</h2>
      <div className="linksContainer">
        <Link to="/" className="links">
          Home
        </Link>
        <Link to="/register" className="links">
          Register
        </Link>
        <Link to="/Login" className="links">
          Login
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
