'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

// Vertical reels, all the same size. Visible cards play muted; a tap turns the
// sound on for that card and mutes whichever card had it before.
// Default selection, used when the CMS carousel list is empty.
const defaultReels = [
  { src: '/content/portfolio/ishri/eni-rhouma-v2-0.mp4', label: 'Ishri' },
  { src: '/content/portfolio/landalucci/landalucci-final.mp4', label: 'Landalucci' },
  { src: '/content/portfolio/first-step/villa-8-expo-with-reem.mp4', label: 'First Step Immobilière' },
  { src: '/content/portfolio/laffa/laffa-final-product-conematique.mp4', label: 'Laffa' },
  { src: '/content/portfolio/marwen/reel-psy-khiyena-v1-0.mp4', label: 'Marwen Riahi' },
  { src: '/content/portfolio/remember-me/remember-me-teaser-v2-0.mp4', label: 'Dexon · Remember Me' },
  { src: '/content/portfolio/apex/final-apex-expo.mp4', label: 'Apex' },
  { src: '/content/portfolio/porto/porto-version-final.mp4', label: 'Porto Coffee' },
  { src: '/content/portfolio/idium/idium.mp4', label: 'Idium' },
  { src: '/content/portfolio/laffa/sabri-yahki.mp4', label: 'Laffa' },
];
// Site videos have a "-poster.jpg" next to them; uploaded videos may have none.
const poster = src => (src.startsWith('/content/') ? src.replace(/\.mp4$/, '-poster.jpg') : undefined);
// Endless loop: the reels are laid out three times. The view stays in the middle
// copy; near either end it jumps by one copy width, which looks identical.
const COPIES = 3;

export default function VideoCarousel({ reels: chosen }) {
  const reels = chosen?.length ? chosen : defaultReels;
  const cards = useMemo(() => Array.from({ length: COPIES }, (_, copy) => reels.map((reel, i) => ({ ...reel, copy, index: copy * reels.length + i }))).flat(), [reels]);
  const scroller = useRef(null);
  const videos = useRef([]);
  const drag = useRef(null);
  const [audible, setAudible] = useState(null);
  const [reduced, setReduced] = useState(false);

  // Width of one copy of the reels, measured between the first cards of two copies.
  const copyWidth = () => {
    const items = scroller.current?.querySelectorAll('.home-reels-track > li');
    return items?.length > reels.length ? items[reels.length].offsetLeft - items[0].offsetLeft : 0;
  };
  function recentre() {
    const el = scroller.current, width = copyWidth();
    if (!el || !width) return;
    let shift = 0;
    if (el.scrollLeft < width * .5) shift = width;
    else if (el.scrollLeft > width * 1.5) shift = -width;
    if (!shift) return;
    // The copy that lands under the eye takes over the playback position and the sound.
    const offset = shift > 0 ? reels.length : -reels.length;
    videos.current.forEach((video, i) => {
      const twin = videos.current[i + offset];
      if (!video || !twin || video.paused) return;
      twin.currentTime = video.currentTime;
      twin.play().catch(() => {});
    });
    if (audible !== null && videos.current[audible + offset]) {
      videos.current[audible].muted = true;
      videos.current[audible + offset].muted = false;
      setAudible(audible + offset);
    }
    el.scrollLeft += shift;
    if (drag.current) drag.current.left += shift;
  }
  useEffect(() => {
    const start = () => { if (scroller.current) scroller.current.scrollLeft = copyWidth(); };
    start();
    window.addEventListener('resize', start);
    return () => window.removeEventListener('resize', start);
  }, []);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReduced(query.matches);
    const onChange = () => setReduced(query.matches);
    query.addEventListener('change', onChange);
    return () => query.removeEventListener('change', onChange);
  }, []);

  // Play the cards that are on screen, pause the others (saves bandwidth).
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const video = entry.target;
        const index = Number(video.dataset.index);
        if (entry.isIntersecting) {
          if (!reduced || index === audible) video.play().catch(() => {});
        } else {
          video.pause();
        }
      }
    }, { root: scroller.current, threshold: .5 });
    videos.current.forEach(video => video && observer.observe(video));
    return () => observer.disconnect();
  }, [reduced, audible]);

  function toggleSound(index) {
    if (drag.current?.moved) return;
    const next = audible === index ? null : index;
    videos.current.forEach((video, i) => {
      if (!video) return;
      video.muted = i !== next;
      if (i === next) video.play().catch(() => {});
      else if (reduced) video.pause();
    });
    setAudible(next);
  }

  // Mouse drag scrolls the row; touch keeps the native swipe.
  function onPointerDown(event) {
    if (event.pointerType !== 'mouse') return;
    drag.current = { x: event.clientX, left: scroller.current.scrollLeft, moved: false };
  }
  function onPointerMove(event) {
    const state = drag.current;
    if (!state) return;
    const dx = event.clientX - state.x;
    // Capture only once it is a real drag, so a simple click still reaches the card.
    if (!state.moved && Math.abs(dx) > 6) { state.moved = true; scroller.current.setPointerCapture(event.pointerId); }
    if (state.moved) scroller.current.scrollLeft = state.left - dx;
  }
  function onPointerUp(event) {
    if (!drag.current) return;
    scroller.current.releasePointerCapture?.(event.pointerId);
    // Let the click that follows a drag see `moved`, then reset.
    setTimeout(() => { drag.current = null; }, 0);
  }

  return (
    <div ref={scroller} className="home-reels" onScroll={recentre} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
      <ul className="home-reels-track">
        {cards.map(({ copy, index, ...reel }) => (
          // Only the middle copy is read by screen readers and reachable with Tab.
          <li key={index} aria-hidden={copy !== 1 || undefined}>
            <button type="button" className="home-reel" aria-pressed={audible === index} tabIndex={copy !== 1 ? -1 : undefined}
              aria-label={`${reel.label} : ${audible === index ? 'couper le son' : 'activer le son'}`}
              onClick={() => toggleSound(index)}>
              <video ref={node => { videos.current[index] = node; }} data-index={index} src={reel.src} poster={reel.poster ?? poster(reel.src)}
                muted loop playsInline preload="none" disablePictureInPicture tabIndex={-1} aria-hidden="true" />
              <span className="home-reel-overlay"><span className="home-reel-label">{reel.label}</span></span>
              <span className="home-reel-sound" aria-hidden="true">
                {audible === index
                  ? <svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" /><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
                  : <svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" /><path d="M16.5 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
