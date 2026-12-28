'use client';

import { useEffect, useRef, useState } from 'react';
import Link, { useT } from '../i18n.jsx';
import ResponsiveImage from '../ui/responsive-image.jsx';
import { favoritePhotos, favoriteVideos } from '../../content/favorites.js';

// Last section before the footer: the work slides by under a white veil, one large
// button leads to the Projects page. Still images only, so phones have no extra video to decode.
const posters = favoriteVideos.map(src => src.replace(/\.mp4$/, '-poster.jpg'));
const visuals = posters.flatMap((poster, i) => [poster, favoritePhotos[i]]).filter(Boolean);
const half = Math.ceil(visuals.length / 2);
const rows = [visuals.slice(0, half), visuals.slice(half)];

export default function PortfolioWall() {
  const t = useT();
  const section = useRef(null);
  const [near, setNear] = useState(false); // images are fetched shortly before the section is reached
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const approach = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setNear(true); approach.disconnect(); }
    }, { rootMargin: '900px 0px' });
    const visible = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
    approach.observe(section.current);
    visible.observe(section.current);
    return () => { approach.disconnect(); visible.disconnect(); };
  }, []);

  return (
    <section ref={section} className="home-wall" data-paused={!inView} aria-label={t('Notre portfolio')}>
      <div className="home-wall-rows" dir="ltr" aria-hidden="true">
        {rows.map((row, index) => (
          <div className="home-wall-track" key={index}>
            {/* Two equal halves: the loop moves by exactly one. */}
            {[0, 1].map(copy => (
              <div className="home-wall-list" key={copy}>
                {row.map(src => (
                  <span key={src}>{near && <ResponsiveImage src={src} alt="" sizes="220px" width="440" height="586" loading="eager" decoding="async" draggable={false} />}</span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div className="home-wall-veil" aria-hidden="true" />
      {/* The link covers the whole section: a tap on the pictures works too. */}
      <Link className="home-wall-link" href="/work">
        <span className="home-wall-button">{t('Voir notre portfolio')}<i aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12h16M13 5l7 7-7 7" /></svg></i></span>
      </Link>
    </section>
  );
}
