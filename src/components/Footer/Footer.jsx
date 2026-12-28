import { FiFacebook, FiTwitter, FiInstagram } from 'react-icons/fi';
import Newsletter from './Newsletter';
import { cafeInfo } from '../../content';
import './Footer.css';

const Footer = () => (
  <footer className="app__footer section__padding">
    <div className="app__footerOverlay">
      <div className="app__footerOverlay-black" />
      <div className="app__footerOverlay-img app__bg" />
    </div>
    <Newsletter />

    <div className="app__footer-links">
      <div className="app__footer-links_contact" id='contact'>
        <h2 className="app__footer-headtext">Contact Us</h2>
        <p className="p__opensans">{cafeInfo.address}</p>
        <p className="p__opensans">{cafeInfo.phone}</p>
      </div>

      <div className="app__footer-links_logo">
        <p className="p__opensans">&quot;Start the morning right with a warm cup of coffee&quot;</p>
        <div className="app__footer-links_icons">
          <a href={cafeInfo.social.facebook} target="_blank" rel="noreferrer" aria-label="Coffina Cafe on Facebook">
            <FiFacebook />
          </a>
          <a href={cafeInfo.social.twitter} target="_blank" rel="noreferrer" aria-label="Coffina Cafe on Twitter">
            <FiTwitter />
          </a>
          <a href={cafeInfo.social.instagram} target="_blank" rel="noreferrer" aria-label="Coffina Cafe on Instagram">
            <FiInstagram />
          </a>
        </div>
      </div>

      <div className="app__footer-links_work">
        <h2 className="app__footer-headtext">Working Hours</h2>
        {cafeInfo.hours.map((hours) => (
          <p className="p__opensans" key={hours}>{hours}</p>
        ))}
      </div>
    </div>

    <div className="footer__copyright">
      <p className="p__opensans">2026 Coffina. All Rights reserved.</p>
    </div>

  </footer>
);

export default Footer;
