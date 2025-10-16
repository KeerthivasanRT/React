import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar.jsx';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';

import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';

function App() {
  return (
    <>
      <Navbar brand="RK Holidays" />
            <Header title="Welcome to RK Holidays"/>
      
            <Routes>
              <Route path="/" element={<Home pageTitle="Home Page" />} />
              <Route path="/about" element={<About pageTitle="About Us" />} />
              <Route path="/contact" element={<Contact pageTitle="Contact Us" />} />
            </Routes>
            <Footer text="© 2025 RKHolidays. All rights reserved." />
    </>
  );
}

export default App;
