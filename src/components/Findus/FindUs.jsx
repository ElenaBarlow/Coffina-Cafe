import React from 'react';
import SubHeading from '../SubHeading/SubHeading';
import images from '../../assets/images';
import { cafeInfo } from '../../content';
import './FindUs.css'

const FindUs = () => {
  const [toggleMenu, setToggleMenu] = React.useState(false);
  const mapUrl = `https://www.google.com/maps?q=${encodeURIComponent(cafeInfo.address)}&output=embed`;

  return( 
    <section className="app__bg app__wrapper section__padding lemonade-container" aria-labelledby="find-us-heading">
      <div className="app__wrapper_info">
        <SubHeading title="Contact" />
        <h2 className="headtext__cormorant" id="find-us-heading" style={{ marginBottom: '3rem' }}>Find Us</h2>
        <div className="app__wrapper-content">
          <p className="p__opensans">{cafeInfo.address}</p>
          <p className="p__cormorant" style={{ color: '#DCCA87', margin: '2rem 0' }}>Opening Hours</p>
          {cafeInfo.hours.map((hours) => (
            <p className="p__opensans" key={hours}>{hours}</p>
          ))}
        </div>
        <button onClick={() => setToggleMenu(!toggleMenu)} className='custom__button map-button' style={{marginTop: '2rem'}} >
          {toggleMenu ? "Hide Map" : "Visit Us"}
        </button>
      </div>

      <div className="map-lemonade-wrapper">
        {toggleMenu ? (
          <iframe
            className='googlemap'
            frameBorder="0"
            scrolling="no"
            marginHeight="0"
            marginWidth="0"
            loading="lazy"
            title={`Map showing Coffina Cafe at ${cafeInfo.address}`}
            src={mapUrl}
          />
        ) : (
          <img
            className="lemonade"
            src={images.lemonade774}
            srcSet={`${images.lemonade774} 774w, ${images.lemonade967} 967w`}
            sizes="(max-width: 650px) calc(100vw - 40px), (max-width: 990px) 70vw, 46vw"
            width={774}
            height={600}
            loading="lazy"
            decoding="async"
            alt="A cold lime drink with fresh lime slices"
          />
        )}
      </div>
    </section>
  )
};

export default FindUs;
