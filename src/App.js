import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Location from './components/Location';
import Reservations from './components/Reservation';
import Gallery from './components/Gallery'; // New import
import About from './components/About';
import Contact from './components/contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <About />
      <Menu />
      <Gallery />
      <Location />
      <Reservations />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
