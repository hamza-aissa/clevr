'use client';

import { useT } from '../i18n.jsx';
import ResponsiveImage from '../ui/responsive-image.jsx';
import { useEffect, useMemo, useRef, useState } from 'react';
import { favoriteVideos } from '../../content/favorites.js';
import { excerptUrl, videoUrl } from '../../lib/video.js';

// Vertical reels, all the same size. Visible cards play muted; a tap turns the
// sound on for that card and mutes whichever card had it before.
// Default selection, used when the CMS carousel list is empty.
const labels = { darkafe: 'Darkafé', ishri: 'Ishri', asia: 'Asia', archigora: 'Archigora', laffa: 'Laffa', landalucci: 'Landalucci', electroshop: 'Electroshop', 'remember-me': 'Dexon · Remember Me' };
const defaultReels = favoriteVideos.map(src => ({ src, label: labels[src.split('/')[3]] }));
// Site videos have a "-poster.jpg" next to them; uploaded videos may have none.
const poster = src => (src.startsWith('/content/') ? src.replace(/\.mp4$/, '-poster.jpg') : undefined);
// Endless loop: the reels are laid out three times. The view stays in the middle
// copy; near either end it jumps by one copy width, which looks identical.
const COPIES = 3;

export default function VideoCarousel({ reels: chosen }) {
  const t = useT();
  const reels = chosen?.length ? chosen : defaultReels;
  const cards = useMemo(() => Array.from({ length: COPIES }, (_, copy) => reels.map((reel, i) => ({ ...reel, copy, index: copy * reels.length + i }))).flat(), [reels]);
  const scroller = useRef(null);
  const videos = useRef([]);
  const drag = useRef(null);
  const sound = useRef(null); // same value as `audible`, readable inside the observers
  const still = useRef(false); // reduced motion
  const settle = useRef(null);
  const finger = useRef(false);
  const [audible, setAudible] = useState(null);

  // Phones can only decode a few videos at once: a card gets its file when it comes
  // close and gives it back when it leaves. Its photo stays underneath until a real
  // frame is on screen, so the card is never black.
  function load(video) {
    // The excerpt while it is silent, the complete video for the card that has the sound.
    const wanted = Number(video.dataset.index) === sound.current ? video.dataset.full : video.dataset.excerpt;
    const current = video.getAttribute('src');
    if (current === wanted || current === video.dataset.full) return;
    video.removeAttribute('data-ready');
    video.src = wanted;
  }
  function unload(video) {
    if (!video.getAttribute('src')) return;
    video.pause();
    video.removeAttribute('data-ready');
    video.removeAttribute('src');
    video.load();
  }
  function start(video) {
    if (still.current && Number(video.dataset.index) !== sound.current) return;
    load(video);
    video.play().catch(() => {});
  }
  function show(event) {
    const video = event.currentTarget;
    if (video.currentTime > 0 && !video.paused) video.setAttribute('data-ready', '');
  }

  // Width of one copy of the reels, measured between the first cards of two copies.
  const copyWidth = () => {
    const items = scroller.current?.querySelectorAll('.home-reels-track > li');
    return items?.length > reels.length ? items[reels.length].offsetLeft - items[0].offsetLeft : 0;
  };
  function recentre(low = .5, high = 1.5) {
    const el = scroller.current, width = copyWidth();
    if (!el || !width) return;
    let shift = 0;
    if (el.scrollLeft < width * low) shift = width;
    else if (el.scrollLeft > width * high) shift = -width;
    if (!shift) return;
    // The copy that lands under the eye takes over the playback position and the sound.
    const offset = shift > 0 ? reels.length : -reels.length;
    videos.current.forEach((video, i) => {
      const twin = videos.current[i + offset];
      if (!video || !twin || video.paused) return;
      if (twin.getAttribute('src') !== video.getAttribute('src')) { twin.removeAttribute('data-ready'); twin.src = video.getAttribute('src'); }
      twin.currentTime = video.currentTime;
      twin.play().catch(() => {});
    });
    if (sound.current !== null && videos.current[sound.current + offset]) {
      videos.current[sound.current].muted = true;
      sound.current += offset;
      videos.current[sound.current].muted = false;
      setAudible(sound.current);
    }
    el.scrollLeft += shift;
    if (drag.current) drag.current.left += shift;
  }
  function onScroll() {
    if (!window.matchMedia('(pointer: coarse)').matches) { recentre(); return; }
    // Touch: moving the row during the swipe would break its momentum.
    // Wait until it has stopped, and only act close to an end.
    clearTimeout(settle.current);
    settle.current = setTimeout(() => { if (!finger.current) recentre(.35, 1.9); }, 180);
  }

  useEffect(() => {
    const el = scroller.current;
    let width = el.clientWidth;
    el.scrollLeft = copyWidth();
    let period = copyWidth();
    // Phones also fire "resize" when the address bar folds: only a new width counts,
    // and the row keeps its place.
    const onResize = () => {
      if (el.clientWidth === width) return;
      const place = period ? el.scrollLeft / period : 1;
      width = el.clientWidth;
      period = copyWidth();
      el.scrollLeft = place * period;
    };
    window.addEventListener('resize', onResize);
    return () => { window.removeEventListener('resize', onResize); clearTimeout(settle.current); };
  }, []);

  useEffect(() => {
    const all = videos.current.filter(Boolean);
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const near = new Set(), visible = new Set();
    let awake = false, timer = 0;
    // Preparing several videos in the same instant makes a phone miss images while scrolling:
    // they are taken one by one, the card on screen first, well before the row is reached.
    const waiting = new Set();
    const prepare = () => {
      timer = 0;
      const video = [...waiting].find(item => visible.has(item)) ?? [...waiting][0];
      if (!video) return;
      waiting.delete(video);
      load(video);
      if (visible.has(video)) start(video);
      if (waiting.size) timer = setTimeout(prepare, 260);
    };
    const refresh = video => {
      if (!awake || !near.has(video)) { waiting.delete(video); unload(video); return; }
      if (!video.getAttribute('src')) {
        waiting.add(video);
        timer ||= setTimeout(prepare, 60);
      } else if (visible.has(video)) start(video); else video.pause();
    };
    const onMotion = () => {
      still.current = query.matches;
      all.forEach(video => { if (still.current && Number(video.dataset.index) !== sound.current) video.pause(); else refresh(video); });
    };
    still.current = query.matches;
    const keep = set => entries => entries.forEach(entry => { set[entry.isIntersecting ? 'add' : 'delete'](entry.target); refresh(entry.target); });
    const nearby = new IntersectionObserver(keep(near), { root: scroller.current, rootMargin: '0px 60% 0px 60%' });
    const onScreen = new IntersectionObserver(keep(visible), { threshold: .5 });
    const section = new IntersectionObserver(([entry]) => { awake = entry.isIntersecting; all.forEach(refresh); }, { rootMargin: '700px 0px' });
    all.forEach(video => { nearby.observe(video); onScreen.observe(video); });
    section.observe(scroller.current);
    query.addEventListener('change', onMotion);
    return () => { clearTimeout(timer); nearby.disconnect(); onScreen.disconnect(); section.disconnect(); query.removeEventListener('change', onMotion); };
  }, [cards]);

  function toggleSound(index) {
    if (drag.current?.moved) return;
    const next = audible === index ? null : index;
    sound.current = next;
    videos.current.forEach((video, i) => {
      if (!video) return;
      video.muted = i !== next;
      if (i === next) { load(video); video.play().catch(() => {}); }
      else if (still.current) video.pause();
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
    <div className="home-reels-stage" dir="ltr"><div ref={scroller} className="home-reels" onScroll={onScroll}
      onTouchStart={() => { finger.current = true; }} onTouchEnd={() => { finger.current = false; onScroll(); }} onTouchCancel={() => { finger.current = false; onScroll(); }}
      onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerUp}>
      <ul className="home-reels-track">
        {cards.map(({ copy, index, ...reel }) => (
          // Only the middle copy is read by screen readers and reachable with Tab.
          <li key={index} aria-hidden={copy !== 1 || undefined}>
            <button type="button" className="home-reel" aria-pressed={audible === index} tabIndex={copy !== 1 ? -1 : undefined}
              aria-label={`${reel.label} : ${audible === index ? t('couper le son') : t('activer le son')}`}
              onClick={() => toggleSound(index)}>
              {(reel.poster ?? poster(reel.src)) && <ResponsiveImage src={reel.poster ?? poster(reel.src)} alt="" sizes="280px" width="720" height="1280" loading="lazy" decoding="async" draggable={false} />}
              <video ref={node => { videos.current[index] = node; }} data-index={index} data-excerpt={excerptUrl(reel.src)} data-full={videoUrl(reel.src)} onTimeUpdate={show}
                muted loop playsInline preload="auto" disablePictureInPicture tabIndex={-1} aria-hidden="true" />
              <span className="home-reel-wait" aria-hidden="true" />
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
    </div></div>
  );
}
