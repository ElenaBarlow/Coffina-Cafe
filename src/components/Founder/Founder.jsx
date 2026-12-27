import React from 'react';
import images from '../../assets/images';
import './Founder.css';

const Founder = () => (
  <div className="app__bg app__wrapper section__padding" id='founder'>
    <div className="app__wrapper_img app__wrapper_img-reverse">
      <img src={images.founderman} alt="founder_image" />
    </div>
    <div className="app__wrapper_info">

      <h1 className="headtext__cormorant">It all started with a cup of coffee and a dream</h1>

      <div className="app__founder-content">
        <div className="app__founder-content_quote">
          <img src={images.quote} alt="quote_image" />
          <p className="p__opensans">I don't know where I'd be today without coffee!</p>
        </div>
        <p className="p__opensans">I would sit in my local coffee shop and think "I want to give this gift of a cozy atmosphere to others". 2 years later I now have people from all sorts of backgrounds coming in to try our famous coffee and desserts.</p>
      </div>

      <div className="app__founder-sign">
        <p>Rami Khan</p>
        <p className="p__opensans">Barista & Founder</p>
        
      </div>
    </div>
  </div>
);

export default Founder;
