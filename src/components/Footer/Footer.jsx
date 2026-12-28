import React from 'react';
import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';
// import { FooterOverlay, Newsletter } from '../../components';
import FooterOverlay from './FooterOverlay';
import Newsletter from './Newsletter';
import './Footer.css';

const Footer = () => (
  <div className="app__footer section__padding" id="login">
    <FooterOverlay />
    <Newsletter />

    <div className="app__footer-links">
      <div className="app__footer-links_contact" id='contact'>
        <h1 className="app__footer-headtext">Contact Us</h1>
        <p className="p__opensans">Broadway, New York City, NY 10036</p>
        <p className="p__opensans">+1 212-344-1230</p>
        <p className="p__opensans">+1 212-555-1230</p>
      </div>

      <div className="app__footer-links_logo">
        <p className="p__opensans">&quot;Start the morning right with a warm cup of coffee&quot;</p>
        <div className="app__footer-links_icons">
          <FiFacebook />
          <FiTwitter />
          <FiInstagram />
        </div>
      </div>

      <div className="app__footer-links_work">
        <h1 className="app__footer-headtext">Working Hours</h1>
        <p className="p__opensans">Monday-Friday:</p>
        <p className="p__opensans">08:00 am - 12:00 am</p>
        <p className="p__opensans">Saturday-Sunday:</p>
        <p className="p__opensans">07:00 am - 11:00 pm</p>
      </div>
    </div>

    <div className="footer__copyright">
      <p className="p__opensans">2026 Coffina. All Rights reserved.</p>
    </div>

  </div>
);

export default Footer;
