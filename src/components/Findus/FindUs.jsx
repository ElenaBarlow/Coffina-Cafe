import React from 'react';
import SubHeading from '../SubHeading/SubHeading';
import images from '../../assets/images';
import './FindUs.css'

const FindUs = () => {
  const [toggleMenu, setToggleMenu] = React.useState(false);

  return( 
    <div className="app__bg app__wrapper section__padding lemonade-container">
      <div className="app__wrapper_info">
        <SubHeading title="Contact" />
        <h1 className="headtext__cormorant" style={{ marginBottom: '3rem' }}>Find Us</h1>
        <div className="app__wrapper-content">
          <p className="p__opensans">Broadway, New York City, NY 10036</p>
          <p className="p__cormorant" style={{ color: '#DCCA87', margin: '2rem 0' }}>Opening Hours</p>
          <p className="p__opensans">Mon - Fri: 10:00 am - 02:00 am</p>
          <p className="p__opensans">Sat - Sun: 10:00 am - 03:00 am</p>
        </div>
        <button onClick={() => setToggleMenu(!toggleMenu)} className='custom__button map-button' style={{marginTop: '2rem'}} >
          {toggleMenu ? "Hide Map" : "Visit Us"}
        </button>
      </div>

      <div className="map-lemonade-wrapper">
        {toggleMenu ? (
          <iframe className='googlemap' frameborder="0" scrolling="no" marginheight="0" marginwidth="0" src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Broadway,%20New%20York%20City,%20NY%2010036+(My%20Business%20Name)&amp;t=k&amp;z=17&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"><a href="https://www.maps.ie/distance-area-calculator.html">distance maps</a></iframe>
        ) : (
          <img className="lemonade" src={images.lemonade} alt="lemonade_img"/>
        )}
      </div>
    </div>
  )
};

export default FindUs;
