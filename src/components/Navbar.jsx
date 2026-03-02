import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <h2>Portfolio</h2>
        </div>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <a href="#home" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</a>
          </li>
          <li className="nav-item">
            <a href="#about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About</a>
          </li>
          <li className="nav-item">
            <a href="#projects" className="nav-link" onClick={() => setIsMenuOpen(false)}>Projects</a>
          </li>
          <li className="nav-item">
            <a href="#achievements" className="nav-link" onClick={() => setIsMenuOpen(false)}>Achievements</a>
          </li>
          <li className="nav-item">
            <a href="#certifications" className="nav-link" onClick={() => setIsMenuOpen(false)}>Certifications</a>
          </li>
          <li className="nav-item">
            <a href="#qualifications" className="nav-link" onClick={() => setIsMenuOpen(false)}>Qualifications</a>
          </li>
          <li className="nav-item">
            <a href="#skills" className="nav-link" onClick={() => setIsMenuOpen(false)}>Skills</a>
          </li>
          <li className="nav-item">
            <a href="#contact" className="nav-link" onClick={() => setIsMenuOpen(false)}>Contact</a>
          </li>
        </ul>

        <div className={`hamburger ${isMenuOpen ? 'active' : ''}`} onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;