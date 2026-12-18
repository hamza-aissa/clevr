'use client';

import { useEffect, useRef } from 'react';
import MediaTile from './media-tile.jsx';
import styles from '../../styles/photo-table.module.css';

// Prints thrown on a table: every photo keeps its own shape, nothing is cropped.
// Each place of the layout expects a portrait or a landscape picture.
const places = ['portrait', 'landscape', 'portrait', 'portrait', 'portrait', 'portrait', 'landscape', 'portrait'];

function arrange(photos) {
  const left = [...photos];
  return places.flatMap(shape => {
    const index = left.findIndex(item => (item.width > item.height ? 'landscape' : 'portrait') === shape);
    return index < 0 ? [] : [{ item: left.splice(index, 1)[0], shape }];
  });
}

export default function PhotoTable({ photos }) {
  const table = useRef(null);

  // The prints wait in a pile, then spread out when the table comes into view.
  // Without JavaScript, or if the table is already visible, they are simply in place.
  useEffect(() => {
    const element = table.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || element.getBoundingClientRect().top < window.innerHeight * .9) return;
    element.setAttribute('data-piled', '');
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.removeAttribute('data-piled');
      observer.disconnect();
    }, { threshold: .22 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <ul className={styles.table} ref={table}>
    {arrange(photos).map(({ item, shape }, index) => <li key={item.src} className={styles[`place${index + 1}`]} data-shape={shape}>
      <MediaTile item={item} natural showName={false} sizes="(max-width: 700px) 62vw, 34vw" />
    </li>)}
  </ul>;
}
