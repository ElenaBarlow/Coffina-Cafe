import React from 'react';
import { GiHamburgerMenu } from 'react-icons/gi';
import { MdOutlineRestaurantMenu } from 'react-icons/md';
import images from '../../assets/images';
import './Navbar.css';

const focusableSelector = 'a[href], button:not([disabled])';

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = React.useState(false);
  const openButtonRef = React.useRef(null);
  const closeButtonRef = React.useRef(null);
  const overlayRef = React.useRef(null);
  const wasOpenRef = React.useRef(false);
  const closedWithLinkRef = React.useRef(false);

  React.useEffect(() => {
    if (!toggleMenu) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        if (!closedWithLinkRef.current) {
          openButtonRef.current?.focus();
        }
        closedWithLinkRef.current = false;
      }
      return undefined;
    }

    wasOpenRef.current = true;
    closeButtonRef.current?.focus();

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setToggleMenu(false);
        return;
      }

      if (event.key !== 'Tab') return;

      const overlay = overlayRef.current;
      if (!overlay) return;

      const focusable = Array.from(overlay.querySelectorAll(focusableSelector));
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && (activeElement === first || !overlay.contains(activeElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (activeElement === last || !overlay.contains(activeElement))) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [toggleMenu]);

  const closeMenu = () => setToggleMenu(false);
  const closeMenuForLink = () => {
    closedWithLinkRef.current = true;
    setToggleMenu(false);
  };

  return (
    <nav className="navbar" aria-label="Primary">
     <a href="#home" className="navbar-logo-link">
       <img className='coffina-logo' src={images.coffinaLockup} alt="Coffina Cafe" width={396} height={100} decoding="async" />
      </a>
      <ul className="navbar-links">
        <li><a href="#home">Home</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#founder">Founder</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#gallery">Gallery</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className="navbar-book-table">
        <a href="#contact">Book Table</a>
      </div>
      <div className="app__navbar-smallscreen">
        <button
          type="button"
          ref={openButtonRef}
          className="hamburger-button"
          aria-label="Open navigation menu"
          aria-expanded={toggleMenu}
          aria-controls="mobile-navigation-menu"
          onClick={() => setToggleMenu(true)}
        >
          <GiHamburgerMenu color="#fff" fontSize={35} aria-hidden="true" />
        </button>
        {toggleMenu && (
          <div
            id="mobile-navigation-menu"
            ref={overlayRef}
            className="app__navbar-smallscreen_overlay flex__center slide-bottom"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            <button
              type="button"
              ref={closeButtonRef}
              className="overlay__close"
              aria-label="Close navigation menu"
              onClick={closeMenu}
            >
              <MdOutlineRestaurantMenu fontSize={27} aria-hidden="true" />
            </button>
            <ul className="app__navbar-smallscreen_links">
              <li><a href="#home" onClick={closeMenuForLink}>Home</a></li>
              <li><a href="#about" onClick={closeMenuForLink}>About</a></li>
              <li><a href="#menu" onClick={closeMenuForLink}>Menu</a></li>
              <li><a href="#contact" onClick={closeMenuForLink}>Contact</a></li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
