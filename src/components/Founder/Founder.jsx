import React from 'react';
import images from '../../assets/images';
import './Founder.css';

const wrapperImageSizes = '(max-width: 450px) calc(80vw - 32px), (max-width: 650px) calc(100vw - 40px), (max-width: 850px) calc(100vw - 80px), (max-width: 1150px) calc(100vw - 120px), 38vw';

const Founder = () => (
  <div className="app__bg app__wrapper section__padding" id='founder'>
    <div className="app__wrapper_img app__wrapper_img-reverse">
      <img
        src={images.founderman612}
        srcSet={`${images.founderman560} 560w, ${images.founderman612} 612w`}
        sizes={wrapperImageSizes}
        width={612}
        height={408}
        loading="lazy"
        decoding="async"
        alt="Rami Khan, founder of Coffina Cafe"
        />
    </div>
    <div className="app__wrapper_info">

      <h1 className="headtext__cormorant">It all started with a cup of coffee and a dream</h1>

      <div className="app__founder-content">
        <div className="app__founder-content_quote">
          <img src={images.quote} alt="" width={94} height={80} loading="lazy" decoding="async" />
          <p className="p__opensans">I don't know where I'd be today without coffee!</p>
        </div>
        <p className="p__opensans">I would sit in my local coffee shop and think "I want to give this gift of a cozy atmosphere to others". After two years of planning, I now welcome people from all sorts of backgrounds who come in to try our coffee and desserts.</p>
      </div>

      <div className="app__founder-sign">
        <p>Rami Khan</p>
        <p className="p__opensans">Barista & Founder</p>
        
      </div>
    </div>
  </div>
);

export default Founder;
