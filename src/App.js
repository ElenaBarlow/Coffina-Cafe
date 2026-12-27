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
    <Navbar />
    <Header />
    <SpecialMenu />
    <Founder />
    <AboutUs />
    <Gallery />
    <FindUs />
    <Footer />
  </div>
);

export default App;
