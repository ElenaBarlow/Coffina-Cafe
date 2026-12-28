import React from 'react';
import { MdClose } from 'react-icons/md';
import SubHeading from '../SubHeading/SubHeading';
import MenuItem from '../SpecialMenu/Menuitems/MenuItem'
import data from '../SpecialMenu/data';
import images from '../../assets/images';
import './SpecialMenu.css';

const focusableSelector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const SpecialMenu = () => {
  const [toggleMenu, setToggleMenu] = React.useState(false);
  const viewMoreButtonRef = React.useRef(null);
  const closeButtonRef = React.useRef(null);
  const overlayRef = React.useRef(null);
  const wasOpenRef = React.useRef(false);

  React.useEffect(() => {
    if (!toggleMenu) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;
        viewMoreButtonRef.current?.focus();
      }
      return undefined;
    }

    wasOpenRef.current = true;
    closeButtonRef.current?.focus({ preventScroll: true });

    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;
    document.body.style.overflow = 'hidden';
    if (scrollBarWidth > 0) {
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setToggleMenu(false);
        return;
      }

      const overlay = overlayRef.current;
      if (!overlay) return;

      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        overlay.scrollBy({ top: event.key === 'ArrowDown' ? 40 : -40, behavior: 'auto' });
        return;
      }

      if (event.key !== 'Tab') return;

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
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [toggleMenu]);

  return (
  <section className="app__specialMenu flex__center section__padding" id="menu" aria-labelledby="menu-heading">
    <div className="app__specialMenu-title">
      <SubHeading title="Strong coffee and fresh desserts"/>
      <h2 className="headtext__cormorant" id="menu-heading">Today&apos;s Special</h2>
    </div>

    <div className="app__specialMenu-menu">
      <div className="app__specialMenu-menu_items  flex__center">
        <p className="app__specialMenu-menu_heading">Coffee</p>
        <div className="app__specialMenu_menu_items">
          {data.coffees.map((coffee, index) => (
            <MenuItem key={coffee.title + index} title={coffee.title} price={coffee.price} tags={coffee.tags} />
          ))}
        </div>
      </div>

      <div className="app__specialMenu-menu_img">
        <img
          src={images.menu700}
          srcSet={`${images.menu700} 700w, ${images.menu1220} 1220w`}
          sizes="(max-width: 650px) calc(100vw - 40px), 410px"
          width={700}
          height={1026}
          loading="lazy"
          decoding="async"
          alt="Coffee and desserts at Coffina Cafe"
        />
      </div>

      <div className="app__specialMenu-menu_cocktails  flex__center">
        <p className="app__specialMenu-menu_heading">Dessert</p>
        <div className="app__specialMenu_menu_items">
          {data.desserts.map((dessert, index) => (
            <MenuItem key={dessert.title + index} title={dessert.title} price={dessert.price} tags={dessert.tags} />
          ))}
        </div>
      </div>
    </div>
    
    <div className='menu-seemore section__padding'>
      <div style={{ marginTop: 15 }}>
        <button
          type="button"
          ref={viewMoreButtonRef}
          className="custom__button"
          aria-expanded={toggleMenu}
          aria-controls="full-menu-dialog"
          onClick={() => setToggleMenu(true)}
        >
          View More
        </button>
      </div>
      {toggleMenu && (
        <div
          id="full-menu-dialog"
          ref={overlayRef}
          className="menu-seemore_overlay flex__center slide-bottom"
          role="dialog"
          aria-modal="true"
          aria-label="Full menu"
        >
          <button
            type="button"
            id="full-menu-close"
            ref={closeButtonRef}
            className="menu-seemore_close"
            onClick={() => setToggleMenu(false)}
            aria-label="Close full menu"
          >
            <MdClose fontSize={24} aria-hidden="true" />
          </button>
          <div className="menu-seemore-menu">
            <div className="app__specialMenu-menu_drinks  flex__center">
              <p className="app__specialMenu-menu_heading2">Drinks</p>
              <div className="app__specialMenu_menu_items2">
                {data.drinks.map((drink, index) => (
                  <MenuItem key={drink.title + index} title={drink.title} price={drink.price} tags={drink.tags} />
                ))}
              </div>
            </div>

            <div className="app__specialMenu-menu_food  flex__center">
              <p className="app__specialMenu-menu_heading2">Food</p>
              <div className="app__specialMenu_menu_items2">
                {data.food.map((food, index) => (
                  <MenuItem key={food.title + index} title={food.title} price={food.price} tags={food.tags} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  </section>

  )
};

export default SpecialMenu;
