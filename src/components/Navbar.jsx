
import React, { useState } from "react";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">

      <a href="#home" className="logo">
        ORA
        <span>EVENT PLANNERS</span>
      </a>

      <button
        className="menu-btn"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <nav className={menuOpen ? "nav-links active" : "nav-links"}>
        <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
        <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
        <a href="#events" onClick={() => setMenuOpen(false)}>Events</a>
        <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
        <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
      </nav>

      <a href="#contact" className="nav-button">
        Book Now ↗
      </a>

    </header>
  );
}

export default Navbar;
