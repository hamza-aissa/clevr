'use client';

import { useEffect, useRef } from 'react';
import MediaTile from '../portfolio/media-tile.jsx';
import styles from './service-page.module.css';

// Three pieces of real work, fanned out. They settle into place on arrival.
export default function ServiceFan({ items }) {
  const list = useRef(null);
  useEffect(() => { list.current?.setAttribute('data-open', ''); }, []);
  return <ul className={styles.fan} ref={list} data-count={items.length}>
    {items.map(item => <li key={item.src}><MediaTile item={item} showName={false} priority sizes="(max-width: 900px) 34vw, 260px" /></li>)}
  </ul>;
}
