'use client';

import Link, { useT } from '../i18n.jsx';
import { useEffect, useId, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import { videoUrl } from '../../lib/video.js';
import ResponsiveImage from '../ui/responsive-image.jsx';
import styles from '../../styles/media-tile.module.css';

const HEADER = 92; // space kept free under the floating menu
const EDGE = 20;
const DURATION = 480;
// Only one visual is open at a time on the page: the ref of its close function.
let closeCurrent = null;

// One visual of the portfolio. It never opens a window: on click it grows in its own
// place, the neighbours fade, and at the end of a video the next one takes over.
// Nothing is downloaded before the mouse or the finger asks for it.
export default function MediaTile({ item, sizes = '(max-width: 700px) 46vw, 25vw', natural = false, showName = true, showLink = true, priority = false }) {
  const t = useT();
  const [phase, setPhase] = useState('closed'); // closed, open, closing
  const [preview, setPreview] = useState(false);
  const [box, setBox] = useState(null);
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const [ready, setReady] = useState(false); // a real frame is on screen
  const [waiting, setWaiting] = useState(false);
  const [following, setFollowing] = useState(false);
  const tile = useRef(null);
  const trigger = useRef(null);
  const media = useRef(null);
  const progress = useRef(null);
  const timer = useRef(null);
  const closeTimer = useRef(null);
  const closeRef = useRef(null);
  const shift = useRef(0);
  const reduced = useReducedMotion();
  const id = useId();
  const video = item.type === 'video';
  const still = video ? item.poster : item.src;
  const open = phase === 'open';

  // Size and place of the enlarged visual, relative to its tile.
  function measure() {
    const element = tile.current;
    // Fanned tiles are rotated by their list item: measure them upright.
    const holder = element.parentElement;
    const before = [holder.style.transform, holder.style.transition];
    holder.style.transition = 'none';
    holder.style.transform = 'none';
    const rect = element.getBoundingClientRect();
    [holder.style.transform, holder.style.transition] = before;
    if (getRail()) {
      const middle = rect.top + rect.height / 2 - (window.innerHeight + HEADER - EDGE) / 2;
      const hidden = rect.top < HEADER || rect.bottom > window.innerHeight - EDGE;
      return { box: { left: 0, top: 0, width: rect.width, height: rect.height }, shift: hidden ? middle : 0 };
    }
    const viewWidth = document.documentElement.clientWidth;
    const viewHeight = window.innerHeight;
    const player = media.current;
    const ratio = (video && player?.videoWidth ? player.videoWidth / player.videoHeight : 0)
      || (item.width && item.height ? item.width / item.height : 0) || (video ? 9 / 16 : 4 / 5);
    let height = Math.min(viewHeight - HEADER - EDGE, video ? 780 : 860);
    let width = height * ratio;
    const widest = Math.min(viewWidth - EDGE * 2, 1040);
    if (width > widest) { width = widest; height = width / ratio; }
    // Stay within the grid when it is wide enough, otherwise within the screen.
    const list = element.closest('ul')?.getBoundingClientRect();
    const bounds = list && list.width >= width ? list : { left: EDGE, right: viewWidth - EDGE };
    const left = Math.max(bounds.left, Math.min(bounds.right - width, rect.left + (rect.width - width) / 2)) - rect.left;
    const top = Math.max(HEADER - window.scrollY, rect.top + (rect.height - height) / 2) - rect.top;
    const offset = rect.top + top < HEADER || rect.top + top + height > viewHeight - EDGE / 2
      ? rect.top + top - Math.max(HEADER, (viewHeight + HEADER - EDGE - height) / 2) : 0;
    return { box: { left, top, width, height }, shift: offset };
  }

  // In a phone carousel the visual plays in its own card: growing would be cut off.
  function getRail() {
    const rail = tile.current?.closest('[data-rail]');
    return rail && getComputedStyle(rail).overflowX === 'auto' ? rail : null;
  }

  function nextTrigger() {
    const list = tile.current?.closest('ul');
    if (!list) return null;
    const triggers = [...list.querySelectorAll('[data-tile-video]')];
    return triggers.length > 1 ? triggers[(triggers.indexOf(trigger.current) + 1) % triggers.length] : null;
  }

  function show() {
    if (open) return;
    clearTimeout(timer.current);
    clearTimeout(closeTimer.current);
    if (closeCurrent !== closeRef) closeCurrent?.current(false);
    closeCurrent = closeRef;
    const player = media.current;
    if (player) {
      player.currentTime = 0;
      player.muted = false;
      setMuted(false);
      // Called inside the click, so browsers allow the sound. If one refuses when
      // the next video starts by itself, it plays muted and the button turns it on.
      player.play().catch(error => {
        if (error.name !== 'NotAllowedError') return;
        player.muted = true;
        setMuted(true);
        player.play().catch(() => {});
      });
    }
    const rail = getRail();
    if (rail) {
      const card = tile.current.parentElement.getBoundingClientRect(), frame = rail.getBoundingClientRect();
      rail.scrollBy({ left: card.left + card.width / 2 - frame.left - frame.width / 2, behavior: reduced ? 'auto' : 'smooth' });
    }
    const target = measure();
    setBox(target.box);
    setPaused(false);
    setFollowing(Boolean(nextTrigger()));
    setPhase('open');
    shift.current = target.shift;
  }

  function close(refocus = true) {
    if (closeCurrent === closeRef) closeCurrent = null;
    const player = media.current;
    if (player) {
      player.pause();
      player.muted = true;
      // Stop the download: the bandwidth goes to the video being watched.
      if (still) { player.load(); setReady(false); setWaiting(false); }
    }
    setPreview(false);
    setBox(null);
    setPhase('closing');
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setPhase('closed'), reduced ? 0 : DURATION);
    if (refocus) requestAnimationFrame(() => trigger.current?.focus({ preventScroll: true }));
  }
  closeRef.current = close;

  function next() {
    const target = nextTrigger();
    if (target) target.click();
    else if (media.current) { media.current.currentTime = 0; media.current.play().catch(() => {}); }
  }
  function togglePlay() {
    const player = media.current;
    if (!player) return;
    if (player.paused) player.play().catch(() => {}); else player.pause();
  }
  function toggleSound() {
    const player = media.current;
    player.muted = !player.muted;
    setMuted(player.muted);
  }

  useEffect(() => {
    if (!open) return;
    tile.current.querySelector('[data-tile-main]')?.focus({ preventScroll: true });
    // After the focus has moved: an earlier scroll would be cancelled with the hidden button.
    const frame = requestAnimationFrame(() => { if (shift.current) window.scrollBy({ top: shift.current, behavior: reduced ? 'auto' : 'smooth' }); });
    const onKey = event => {
      if (event.key === 'Escape') { event.preventDefault(); closeRef.current(); }
      if (video && event.key === 'ArrowRight' && event.target.type !== 'range') { event.preventDefault(); next(); }
    };
    const onClick = event => { if (!tile.current?.contains(event.target)) closeRef.current(false); };
    const onResize = () => setBox(measure().box);
    // Scrolling on simply puts the visual back in its place.
    let seen = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio > .4) seen = true;
      else if (seen && entry.intersectionRatio < .2) closeRef.current(false);
    }, { threshold: [0, .2, .4, .6] });
    observer.observe(tile.current.firstElementChild);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  useEffect(() => () => {
    clearTimeout(timer.current);
    clearTimeout(closeTimer.current);
    if (closeCurrent === closeRef) closeCurrent = null;
  }, []);

  // Muted preview under the mouse.
  useEffect(() => { if (preview && phase === 'closed') media.current?.play().catch(() => {}); }, [preview, phase]);
  function enter(event) {
    if (!video || reduced || closeCurrent || phase !== 'closed' || event.pointerType !== 'mouse') return;
    timer.current = setTimeout(() => { if (!closeCurrent) setPreview(true); }, 160);
  }
  function leave() {
    clearTimeout(timer.current);
    if (phase !== 'closed') return;
    setPreview(false);
    media.current?.pause();
  }

  const playing = phase !== 'closed' || preview;
  return (
    <div className={styles.tile} ref={tile} data-phase={phase === 'closed' ? undefined : phase} data-named={showName || undefined} data-phone={item.src.includes('/nexus/') || undefined}
      style={natural ? { aspectRatio: item.width && item.height ? `${item.width} / ${item.height}` : '4 / 5' } : undefined}
      onPointerEnter={enter} onPointerLeave={leave}>
      <div className={styles.stage} style={box ?? undefined} role={open ? 'group' : undefined} aria-label={open ? item.project : undefined}>
        {still && <ResponsiveImage src={still} alt={item.alt} width={natural && item.width ? item.width : 720} height={natural && item.height ? item.height : 1280}
          sizes={!video && phase !== 'closed' ? '(max-width: 700px) 92vw, 800px' : sizes} loading={priority ? 'eager' : 'lazy'} decoding="async" />}
        {video && <video ref={media} className={styles.video} data-visible={(playing && ready) || !still || undefined} src={still ? videoUrl(item.src) : `${videoUrl(item.src)}#t=0.5`} muted loop={!open}
          playsInline preload={still ? 'none' : 'metadata'} disablePictureInPicture tabIndex={-1} aria-hidden={!open}
          onWaiting={() => setWaiting(true)} onPlaying={() => setWaiting(false)} onPlay={() => setPaused(false)} onPause={() => setPaused(true)} onEnded={next}
          onTimeUpdate={event => {
            if (!ready && event.currentTarget.currentTime > 0) setReady(true);
            const bar = progress.current;
            if (!bar || !event.currentTarget.duration) return;
            const value = event.currentTarget.currentTime / event.currentTarget.duration * 100;
            bar.value = value;
            bar.style.setProperty('--played', `${value}%`);
          }} />}

        <button ref={trigger} type="button" className={styles.trigger} data-tile-video={video || undefined} hidden={open} aria-label={`${video ? t('Voir la vidéo') : t('Agrandir la photo')} : ${item.project}`}
          onClick={event => { event.stopPropagation(); show(); }}>
          {video && <span className={styles.play} aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg></span>}
          {showName && <span className={styles.name}>{item.project}</span>}
        </button>

        {/* The photo stays visible under this ring until the video really starts. */}
        {video && open && !paused && (!ready || waiting) && <span className={styles.wait} role="status"><span className="sr-only">{t('Chargement')}</span></span>}

        {open && <>
          <button type="button" className={styles.surface} data-tile-main onClick={video ? togglePlay : () => close()}
            aria-label={video ? (paused ? t('Lire') : t('Mettre en pause')) : t('Réduire la photo')}>
            {video && paused && <span className={styles.bigPlay} aria-hidden="true"><svg width="26" height="26" viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg></span>}
          </button>
          <button type="button" className={`${styles.control} ${styles.close}`} onClick={() => close()} aria-label={t('Réduire')}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg>
          </button>
          <div className={styles.bar}>
            <div className={styles.row}>
              <span className={styles.caption}><strong>{item.project}</strong>{showLink && item.slug && <Link href={`/work/${item.slug}`}>{t('Voir le projet')}</Link>}</span>
              {video && <button type="button" className={styles.control} onClick={toggleSound} aria-pressed={!muted} aria-label={muted ? t('Activer le son') : t('Couper le son')}>
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" /><path d={muted ? 'M16.5 9.5l5 5m0-5l-5 5' : 'M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
              </button>}
              {video && following && <button type="button" className={styles.control} onClick={event => { event.stopPropagation(); next(); }} aria-label={t('Vidéo suivante')}>
                <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5v14l10-7z" fill="currentColor" /><path d="M18.5 5v14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
              </button>}
            </div>
            {video && <input ref={progress} id={id} className={styles.progress} type="range" dir="ltr" min="0" max="100" step="any" defaultValue="0" aria-label={t('Avancement de la vidéo')}
              onInput={event => {
                const player = media.current;
                event.currentTarget.style.setProperty('--played', `${event.currentTarget.value}%`);
                if (player?.duration) player.currentTime = event.currentTarget.value / 100 * player.duration;
              }} />}
          </div>
        </>}
      </div>
    </div>
  );
}
