import React from 'react';

const Header = () => {
  const scrollToHome = () => {
    document.getElementById('home').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header>
      <div className="container">
        <div className="logo" onClick={scrollToHome} role="button" tabIndex={0} onKeyDown={(e) => e.key === 'Enter' && scrollToHome()}>
          Flavor Haven
        </div>
        <nav>
          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#south">South Indian</a></li>
            <li><a href="#north">North Indian</a></li>
            <li><a href="#snacks">Snacks</a></li>
            <li><a href="#juices">Juices</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#location">Location</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
