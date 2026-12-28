import React from 'react';
import SubHeading from '../SubHeading/SubHeading';
import images from '../../assets/images';
import './Header.css';

const Header = () => (
  <div className='header-container app__wrapper section__padding' id='home'>
    <div className='app__wrapper_info'>
      <SubHeading  title='Chase the new flavour' />
      <h1 className='header-h1'>The Sanctuary for Coffee lovers</h1>
      <p className='p__opensans' style={{ margin: '2rem 0'}}>
      Find your new favourite coffee from different selections all over the world!
      </p> 
      <a href="#menu"><button type='button' className='custom__button'>Explore Menu</button></a>
    </div> 

    <div className='app__wrapper_img'>
      <img src={images.welcome} alt='Coffee, flowers, and a cookie on a cafe table' />
    </div>
  </div>
);

export default Header;
