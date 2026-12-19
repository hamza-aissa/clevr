'use client';

import { videoUrl } from '../../lib/video.js';
import Link, { useT } from '../i18n.jsx';
import { useEffect, useRef, useState } from 'react';
import { useAnimate, useReducedMotion, stagger } from 'motion/react';

export default function HomeHero() {
  const t = useT();
  const [scope, animate] = useAnimate();
  const reduced = useReducedMotion();
  const video = useRef(null);
  const [paused, setPaused] = useState(false);

  function toggleVideo() {
    const element = video.current;
    const next = !paused;
    setPaused(next);
    // PageTransition reads this flag before restarting the video while scrolling.
    if (next) { element.dataset.userPaused = 'true'; element.pause(); }
    else { delete element.dataset.userPaused; element.play().catch(() => {}); }
  }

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
            src={videoUrl('/content/portfolio/landalucci/hero-excerpt.mp4')} />
          <div className="home-hero-shade" />
        </div>
        <div className="home-wrap home-hero-content">
          <h1 id="hero-title" aria-label={`${t('Votre valeur.')} ${t('Rendue visible.')}`}>
            <span className="home-title-mask"><span className="home-title-line">{t('Votre valeur.')}</span></span>
            <span className="home-title-mask"><span className="home-title-line">{t('Rendue visible.')}</span></span>
          </h1>
          <p className="home-hero-lead"><span>{t('Stratégie, tournage et montage de vos reels.')}</span><span>{t('De l’idée à la croissance.')}</span></p>
          <div className="home-hero-actions">
            <Link className="home-button" href="/contact">{t('Demander un devis gratuit')}</Link>
            <a className="home-text-link" href="#work">{t('Voir nos réalisations')}</a>
          </div>
        </div>
        <button className="home-hero-pause" type="button" onClick={toggleVideo} aria-label={paused ? t('Relancer la vidéo de fond') : t('Mettre en pause la vidéo de fond')}>
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">{paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />}</svg>
        </button>
      </div>
    </section>
  );
}
