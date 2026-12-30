
import React from 'react';

export default function Nav() {
  return (
    <nav className="navbar">
      <div className="logo">MyWebsite</div>

      <ul className="nav-links">
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/services">Services</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>

      <button className="login-btn">Login</button>
    </nav>
  );
}
