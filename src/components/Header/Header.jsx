import React from 'react';
import SubHeading from '../SubHeading/SubHeading';
import images from '../../assets/images';
import './Header.css';

const wrapperImageSizes = '(max-width: 450px) calc(80vw - 32px), (max-width: 650px) calc(100vw - 40px), (max-width: 850px) calc(100vw - 80px), (max-width: 1150px) calc(100vw - 120px), 38vw';

const Header = () => (
  <section className='header-container app__wrapper section__padding' id='home' aria-labelledby='hero-heading'>
    <div className='app__wrapper_info'>
      <SubHeading  title='Chase the new flavour' />
      <h1 className='header-h1' id='hero-heading'>The Sanctuary for Coffee lovers</h1>
      <p className='p__opensans' style={{ margin: '2rem 0'}}>
      Find your new favourite coffee from different selections all over the world!
      </p> 
      <a href="#menu" className="custom__button hero__menu-link">Explore Menu</a>
    </div> 

    <div className='app__wrapper_img'>
      <img
        src={images.welcome1110}
        srcSet={`${images.welcome560} 560w, ${images.welcome1110} 1110w, ${images.welcome1220} 1220w, ${images.welcome1530} 1530w, ${images.welcome2060} 2060w`}
        sizes={wrapperImageSizes}
        width={1110}
        height={1665}
        loading="eager"
        decoding="async"
        alt='Coffee, flowers, and a cookie on a cafe table'
      />
    </div>
  </section>
);

export default Header;
