import React, { useState } from 'react';
import { BsFillPlayFill, BsPauseFill } from 'react-icons/bs';
import meal from '../../assets/meal.mp4';
import './AboutUs.css';

const About = () => {
  const [playVideo, setPlayVideo] = useState(false); 
  const vidRef = React.useRef();

  const handleVideo = () => {
    setPlayVideo((prevPlayVideo) => !prevPlayVideo);
   
    if(playVideo) {
      vidRef.current.pause();
    } else {
      vidRef.current.play();
    }
  }

 return (
  <div className='app__video'>
    <video 
      src={meal}
      ref={vidRef}
      type='video/mp4'
      loop 
      controls={false} 
      muted
    /> 
    

    <div className='app__video-overlay flex__center' id='about'>
      
    <div className='app__aboutus-content flex__center'>
      <div className='app__aboutus-content_about'>
        <h1 className='headtext__cormorant'>About Us</h1>
        <p className='p__opensans'>
          Opening in 2024, Coffina coffee is an energetic, vibrant cafe and business. We specialise in importing coffee from every corner of the world - 
          from the biggest coffee bean farms in Brazil to the smallest remote village in Yemen. 
        </p>
      </div>

      <div />

      <div 
        className='app__video-overlay_circle flex__center'
        onClick={handleVideo}
      > 
        {playVideo 
          ? <BsPauseFill color='#fff' fontSize={30} />
          : <BsFillPlayFill color='#fff' fontSize={30} />}


      </div>
    </div>
  </div>
</div>
 )
}

export default About;

