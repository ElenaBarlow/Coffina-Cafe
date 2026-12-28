import React from 'react';
import { BsFillPlayFill, BsPauseFill } from 'react-icons/bs';
import './AboutUs.css';

const baseUrl = import.meta.env.BASE_URL;
const videoSrc = `${baseUrl}media/meal.mp4`;
const videoPoster = `${baseUrl}media/meal-poster.webp`;

const About = () => {
  const [playVideo, setPlayVideo] = React.useState(false);
  const [videoRequested, setVideoRequested] = React.useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));
  const vidRef = React.useRef();
  const containerRef = React.useRef();

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener('change', updatePreference);
      return () => mediaQuery.removeEventListener('change', updatePreference);
    }

    mediaQuery.addListener(updatePreference);
    return () => mediaQuery.removeListener(updatePreference);
  }, []);

  const loadVideoSource = React.useCallback(() => {
    const video = vidRef.current;
    if (video && !video.getAttribute('src')) {
      video.src = videoSrc;
      video.load();
    }
    setVideoRequested(true);
  }, []);

  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    if (!('IntersectionObserver' in window)) {
      if (!prefersReducedMotion) loadVideoSource();
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !prefersReducedMotion) {
          loadVideoSource();
          observer.disconnect();
        }
      },
      { rootMargin: '100% 0px' }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [loadVideoSource, prefersReducedMotion]);

  React.useEffect(() => {
    if (!videoRequested || prefersReducedMotion) return;

    const video = vidRef.current;
    if (video) {
      video.muted = true;
      video.play().catch(() => {});
    }
  }, [videoRequested, prefersReducedMotion]);

  const handleVideo = () => {
    const video = vidRef.current;
    if (!video) return;

    loadVideoSource();
    video.muted = true;

    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  };

  return (
    <section className='app__video' ref={containerRef} aria-labelledby='about-heading'>
      <video
        ref={vidRef}
        poster={videoPoster}
        preload='metadata'
        playsInline
        loop
        controls={false}
        muted
        autoPlay={!prefersReducedMotion}
        onPlay={() => setPlayVideo(true)}
        onPause={() => setPlayVideo(false)}
      />

      <div className='app__video-overlay flex__center' id='about'>
        <div className='app__aboutus-content flex__center'>
          <div className='app__aboutus-content_about'>
            <h2 className='headtext__cormorant' id='about-heading'>About Us</h2>
            <p className='p__opensans'>
              Opening in 2026, Coffina Cafe is an energetic, vibrant coffee shop. We specialise in importing coffee from every corner of the world -
              from the biggest coffee bean farms in Brazil to the smallest remote village in Yemen.
            </p>
          </div>

          <div />

          <button
            type='button'
            className='app__video-overlay_circle flex__center'
            onClick={handleVideo}
            aria-label={playVideo ? 'Pause background video' : 'Play background video'}
            aria-pressed={playVideo}
          >
            {playVideo
              ? <BsPauseFill color='#fff' fontSize={30} aria-hidden='true' />
              : <BsFillPlayFill color='#fff' fontSize={30} aria-hidden='true' />}
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
