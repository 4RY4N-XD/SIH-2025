import React from 'react';
import './myComp.css';
import logo from './logo.jpg'; // Ensure you have a logo image in the same directory

const Navbar = () => {
    return (
       <div className="MainNavbar">
  <nav className="custom-navbar">
    <div className="navbar-container">
      <a className="navbar-brand" href="#">Ocean Hazard Reporting</a>
      <button className="navbar-toggle" aria-label="Toggle navigation">
        ☰
      </button>
      <div className="navbar-links">
        <ul className="nav-list">
          <li className="nav-item">
            <a className="nav-link active" href="#">Home</a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#">Language</a>
          </li>
        </ul>
      </div>
      <div className="logo">
        <img src={logo} alt="Logo" className="logo-image" />
      </div>
    </div>
  </nav>
</div>
    );
};

export default Navbar;
