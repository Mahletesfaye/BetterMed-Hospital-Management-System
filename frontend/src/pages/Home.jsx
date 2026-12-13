import React from 'react'

function Home() {
  return (
    <nav className="navbar">
    <a href="#home" className="logo">
        <span>Better<span className="logo-highlight">Med</span></span>
    </a>
     <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About Us</a>
        <a href="#services">Services</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="nav-buttons">
        <a href="/login" className="login-btn">Sign In</a>
        <a href="/register" className="register-btn">Create Account</a>
      </div>
    </nav>
  )
}

export default Home