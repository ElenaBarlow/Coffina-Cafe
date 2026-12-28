import React from 'react';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import Header from './components/Header/Header';
import SpecialMenu from './components/SpecialMenu/SpecialMenu';
import Founder from './components/Founder/Founder';
import AboutUs from './components/AboutUs/AboutUs';
import Gallery from './components/Gallery/Gallery';
import FindUs from './components/Findus/FindUs';
import Footer from './components/Footer/Footer';


const App = () => (
  <div>
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <Navbar />
    <main id="main-content" tabIndex={-1}>
      <Header />
      <SpecialMenu />
      <Founder />
      <AboutUs />
      <Gallery />
      <FindUs />
    </main>
    <Footer />
  </div>
);

export default App;
