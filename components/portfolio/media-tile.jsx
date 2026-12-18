'use client';

import { useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import MediaDialog from './media-dialog.jsx';
import ResponsiveImage from '../ui/responsive-image.jsx';
import styles from '../../styles/media-tile.module.css';

// One visual of the portfolio. Videos play muted under the mouse and open
// full size, with sound, on click. Nothing is downloaded before that.
export default function MediaTile({ item, sizes = '(max-width: 700px) 46vw, 25vw', natural = false, showName = true, priority = false }) {
  const [preview, setPreview] = useState(false);
  const timer = useRef(null);
  const reduced = useReducedMotion();
  const video = item.type === 'video';
  const still = video ? item.poster : item.src;
  const width = natural && item.width ? item.width : 720;
  const height = natural && item.height ? item.height : 1280;

  function enter(event) {
    if (!video || reduced || event.pointerType !== 'mouse') return;
    timer.current = setTimeout(() => setPreview(true), 160);
  }
  function leave() {
    clearTimeout(timer.current);
    setPreview(false);
  }

  return (
    <div className={styles.tile} data-natural={natural || undefined} data-named={showName || undefined} onPointerEnter={enter} onPointerLeave={leave} onClick={leave}>
      <MediaDialog item={item} triggerClass={styles.trigger} label={`${video ? 'Voir la vidéo' : 'Agrandir la photo'} : ${item.project}`}>
        {still
          ? <ResponsiveImage src={still} alt={item.alt} width={width} height={height} sizes={sizes} loading={priority ? 'eager' : 'lazy'} decoding="async" />
          : <video src={`${item.src}#t=0.5`} muted playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />}
        {preview && <video className={styles.preview} src={item.src} muted loop playsInline autoPlay aria-hidden="true" tabIndex={-1} />}
        {video && <span className={styles.play} aria-hidden="true"><svg width="14" height="14" viewBox="0 0 24 24"><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg></span>}
        {showName && <span className={styles.name}>{item.project}</span>}
      </MediaDialog>
    </div>
  );
}
