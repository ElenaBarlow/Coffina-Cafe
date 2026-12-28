import React from 'react';
import { MdClose } from 'react-icons/md';
import SubHeading from '../SubHeading/SubHeading';
import MenuItem from '../SpecialMenu/Menuitems/MenuItem'
import data from '../SpecialMenu/data';
import images from '../../assets/images';
import './SpecialMenu.css';

const SpecialMenu = () => {
  const [toggleMenu, setToggleMenu] = React.useState(false);
  return (
  <div className="app__specialMenu flex__center section__padding" id="menu">
    <div className="app__specialMenu-title">
      <SubHeading title="Strong coffee and fresh desserts"/>
      <h1 className="headtext__cormorant">Today&apos;s Special</h1>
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
        <button type="button" className="custom__button" onClick={() => setToggleMenu(true)}>View More</button>
      </div>
      {toggleMenu && (
          <>
          <button
            type="button"
            className="menu-seemore_close"
            onClick={() => setToggleMenu(false)}
            aria-label="Close full menu"
          >
            <MdClose fontSize={24} aria-hidden="true" />
          </button>
          <div className="menu-seemore_overlay flex__center slide-bottom">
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
          </>
        )}
    </div>
  </div> 

  )
};

export default SpecialMenu;
