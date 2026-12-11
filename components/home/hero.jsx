'use client';

import { useEffect, useRef, useState } from 'react';
import { useAnimate, useReducedMotion, stagger } from 'motion/react';

export default function HomeHero() {
  const [scope, animate] = useAnimate();
  const reduced = useReducedMotion();
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let controls;
    const enter = () => {
      controls = animate('.home-title-line',
        { transform: ['translateY(100%)', 'translateY(0%)'] },
        { duration: 0.85, delay: stagger(0.12), ease: [0.22, 1, 0.36, 1] });
    };
    if (document.querySelector('.loader:not(.is-done)')) {
      window.addEventListener('clevr:ready', enter, { once: true });
    } else enter();
    return () => {
      window.removeEventListener('clevr:ready', enter);
      controls?.stop();
    };
  }, [animate]);

  useEffect(() => {
    const element = video.current;
    if (reduced) { element.pause(); return; }
    const startVideo = () => element.play().catch(() => {});
    if (document.querySelector('.loader:not(.is-done)')) {
      window.addEventListener('clevr:ready', startVideo, { once: true });
    } else startVideo();
    const onVisibility = () => { if (document.hidden) element.pause(); };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) element.pause();
    });
    observer.observe(element);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect();
      window.removeEventListener('clevr:ready', startVideo);
      document.removeEventListener('visibilitychange', onVisibility);
      element.pause();
    };
  }, [reduced]);

    return (
    <section ref={scope} className="home-hero hero" aria-labelledby="hero-title" id="top">
      <div className="home-hero-scene">
        <div className="home-hero-backdrop" aria-hidden="true">
          <video ref={video} loop muted playsInline preload="metadata"
            poster="/content/portfolio/landalucci/landalucci-final-poster.jpg"
            src="/content/portfolio/landalucci/hero-excerpt.mp4"
            onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
          <div className="home-hero-shade" />
        </div>
        <div className="home-wrap home-hero-content">
          <h1 id="hero-title" aria-label="Votre valeur. Rendue visible.">
            <span className="home-title-mask"><span className="home-title-line">Votre valeur.</span></span>
            <span className="home-title-mask"><span className="home-title-line">Rendue visible.</span></span>
          </h1>
          <p>Stratégie, direction créative et contenus photo & vidéo pour les experts et les entreprises qui ont quelque chose à montrer.</p>
          <div className="home-hero-actions">
            <a className="home-button" href="/contact">Parlons de votre projet</a>
            <a className="home-text-link" href="#work">Voir nos réalisations</a>
          </div>
        </div>
        <a className="home-hero-credit" href="/work/landalucci">Landalucci — Film Qamraya</a>
        <button className="home-film-toggle" type="button"
          aria-label={playing ? 'Mettre la vidéo en pause' : 'Lire la vidéo'}
          aria-pressed={!playing}
          onClick={() => { if (video.current.paused) video.current.play().catch(() => {}); else video.current.pause(); }}>
          {playing ? 'Pause vidéo' : 'Lire la vidéo'}
        </button>
      </div>
    </section>
  );
}
