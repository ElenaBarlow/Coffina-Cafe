import React from 'react';
import { BsInstagram, BsArrowLeftShort, BsArrowRightShort } from 'react-icons/bs';
import SubHeading from '../SubHeading/SubHeading';
import images from '../../assets/images';
import { cafeInfo } from '../../content';
import './Gallery.css';

const galleryImages = [
  {
    src: images.gallery01600,
    srcSet: `${images.gallery01480} 480w, ${images.gallery01600} 600w, ${images.gallery01800} 800w`,
    sizes: '(max-width: 650px) 240px, (min-width: 2000px) 400px, 301px',
    width: 600,
    height: 900,
  },
  {
    src: images.gallery02960,
    srcSet: `${images.gallery02480} 480w, ${images.gallery02960} 960w, ${images.gallery021600} 1600w`,
    sizes: '(max-width: 650px) 360px, (min-width: 2000px) 600px, 500px',
    width: 960,
    height: 640,
  },
  {
    src: images.gallery03960,
    srcSet: `${images.gallery03480} 480w, ${images.gallery03960} 960w, ${images.gallery031600} 1600w`,
    sizes: '(max-width: 650px) 360px, (min-width: 2000px) 600px, 500px',
    width: 960,
    height: 639,
  },
  {
    src: images.gallery04960,
    srcSet: `${images.gallery04480} 480w, ${images.gallery04960} 960w, ${images.gallery041600} 1600w`,
    sizes: '(max-width: 650px) 360px, (min-width: 2000px) 600px, 500px',
    width: 960,
    height: 640,
  },
];

const Gallery = () => {
  const scrollRef = React.useRef(null);

  const scroll = (direction) => {
    const { current } = scrollRef;

    if (direction === 'left') {
      current.scrollLeft -= 300;
    } else {
      current.scrollLeft += 300;
    }
  };

  return (
    <div className="app__gallery flex__center" id='gallery'>
      <div className="app__gallery-content">
        <SubHeading title="Instagram" />
        <h1 className="headtext__cormorant">Photo Gallery</h1>
        <p className="p__opensans" style={{ color: '#AAAAAA', marginTop: '2rem' }}>Here are some pictures from social media our customers tagged us in!</p>
      
      </div>
      <div className="app__gallery-images">
        <div className="app__gallery-images_container" ref={scrollRef}>
          {galleryImages.map((image, index) => (
            <div className="app__gallery-images_card flex__center" key={`gallery-photo-${index + 1}`}>
              <img
                src={image.src}
                srcSet={image.srcSet}
                sizes={image.sizes}
                width={image.width}
                height={image.height}
                loading="lazy"
                decoding="async"
                alt={`Coffina Cafe gallery photo ${index + 1}`}
              />
              <a
                className="gallery__image-icon"
                href={cafeInfo.social.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Coffina Cafe on Instagram"
              >
                <BsInstagram />
              </a>
            </div>
          ))}
        </div>
        <div className="app__gallery-images_arrows">
          <BsArrowLeftShort className="gallery__arrow-icon" onClick={() => scroll('left')} />
          <BsArrowRightShort className="gallery__arrow-icon" onClick={() => scroll('right')} />
        </div>
      </div>
    </div>
  );
};

export default Gallery;
