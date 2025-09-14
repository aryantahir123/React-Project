import React from 'react'

function Header() {
  return (
    <header className="header">
      <nav className="navbar">
        <div className="nav-brand">
          <h2>My Website</h2>
        </div>
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#contact">Contact</a></li>
          <li><a href="#services">Services</a></li>
        </ul>
      </nav>
    </header>
  );
}

export default Header
