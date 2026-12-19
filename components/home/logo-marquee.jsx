'use client';

import { useT } from '../i18n.jsx';
import { useEffect, useRef, useState } from 'react';

export default function LogoMarquee({ children }) {
  const t = useT();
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
        <h2 id="references-title">{t('Ils nous ont fait confiance.')}</h2>
      </div>
      <div ref={marquee} className="home-logo-marquee" data-paused={!inView} tabIndex={0}
        dir="ltr" aria-label={t('Logos des clients. Au clavier, la liste est fixe et peut défiler horizontalement.')}
        onFocusCapture={event => {
          if (event.target.matches(':focus-visible')) event.target.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
        }}>
        {/* Centred window with faded edges: logos appear and disappear before the screen border. */}
        <div className="home-logo-window">{children}</div>
      </div>
    </>
  );
}
