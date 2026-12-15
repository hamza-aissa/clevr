'use client';

import { useEffect, useRef, useState } from 'react';

export default function LogoMarquee({ children }) {
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const marquee = useRef(null);

  useEffect(() => {
    let intersects = false;
    const update = () => setInView(intersects && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => { intersects = entry.isIntersecting; update(); });
    observer.observe(marquee.current);
    document.addEventListener('visibilitychange', update);
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', update); };
  }, []);

  return (
    <>
      <div className="home-wrap home-references-heading">
        <p>Des projets construits ensemble.</p>
        <button className="home-logo-toggle" type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>
          {paused ? 'Reprendre le défilement' : 'Pause défilement'}
        </button>
      </div>
      <div ref={marquee} className="home-logo-marquee" data-paused={paused || !inView} tabIndex={0}
        aria-label="Logos des clients. Au clavier, la liste est fixe et peut défiler horizontalement."
        onFocusCapture={event => {
          if (event.target.closest('a') && event.target.matches(':focus-visible')) event.target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
        }}>
        {children}
      </div>
    </>
  );
}
