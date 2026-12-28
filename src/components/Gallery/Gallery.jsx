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
    alt: 'Coffee with cocoa beside nut cake',
  },
  {
    src: images.gallery02960,
    srcSet: `${images.gallery02480} 480w, ${images.gallery02960} 960w, ${images.gallery021600} 1600w`,
    sizes: '(max-width: 650px) 240px, (min-width: 2000px) 400px, 301px',
    width: 960,
    height: 640,
    alt: 'Cake with cream and a strawberry beside coffee',
  },
  {
    src: images.gallery03960,
    srcSet: `${images.gallery03480} 480w, ${images.gallery03960} 960w, ${images.gallery031600} 1600w`,
    sizes: '(max-width: 650px) 240px, (min-width: 2000px) 400px, 301px',
    width: 960,
    height: 639,
    alt: 'Latte and iced pastry on a cafe table',
  },
  {
    src: images.gallery04960,
    srcSet: `${images.gallery04480} 480w, ${images.gallery04960} 960w, ${images.gallery041600} 1600w`,
    sizes: '(max-width: 650px) 240px, (min-width: 2000px) 400px, 301px',
    width: 960,
    height: 640,
    alt: 'Granola, berries, cake, and coffee on a cafe table',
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
    <section className="app__gallery flex__center" id='gallery' aria-labelledby="gallery-heading">
      <div className="app__gallery-content">
        <SubHeading title="Instagram" />
        <h2 className="headtext__cormorant" id="gallery-heading">Photo Gallery</h2>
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
                alt={image.alt}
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
          <button
            type="button"
            className="gallery__arrow-icon gallery__arrow-button"
            aria-label="Scroll gallery left"
            onClick={() => scroll('left')}
          >
            <BsArrowLeftShort aria-hidden="true" />
          </button>
          <button
            type="button"
            className="gallery__arrow-icon gallery__arrow-button"
            aria-label="Scroll gallery right"
            onClick={() => scroll('right')}
          >
            <BsArrowRightShort aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
