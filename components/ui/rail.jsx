'use client';

import { Children, useEffect, useLayoutEffect, useRef } from 'react';

// A row of cards. On a computer it is the plain list, laid out by its own class.
// On a phone (800px and below) it becomes a carousel to swipe, the next card showing
// on the edge, with a thin position bar underneath. Styles: styles/rail.css.
// `start`: position of the card shown first on a phone (0 = the first one).
export default function Rail({ as: List = 'ul', className, label, start = 0, children, ...rest }) {
  const list = useRef(null);
  const bar = useRef(null);
  const many = Children.toArray(children).length > 1;

  // Before the first paint, so the row never appears to jump.
  useLayoutEffect(() => {
    const element = list.current;
    const card = element?.children[start];
    if (!start || !card || element.scrollWidth <= element.clientWidth) return;
    const place = card.getBoundingClientRect(), frame = element.getBoundingClientRect();
    element.scrollLeft += place.left - frame.left - (frame.width - place.width) / 2;
  }, [start]);

  useEffect(() => {
    const element = list.current;
    if (!many || !element) return;
    const update = () => {
      const { scrollWidth, clientWidth } = element;
      const scrollLeft = Math.abs(element.scrollLeft); // negative from right to left
      const reach = scrollWidth - clientWidth;
      bar.current?.style.setProperty('--size', scrollWidth ? clientWidth / scrollWidth : 1);
      bar.current?.style.setProperty('--at', reach > 1 ? Math.min(1, Math.max(0, scrollLeft / reach)) : 0);
      bar.current?.toggleAttribute('data-idle', reach <= 1);
    };
    update();
    element.addEventListener('scroll', update, { passive: true });
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => { element.removeEventListener('scroll', update); observer.disconnect(); };
  }, [many]);

  return <>
    <List ref={list} className={className} data-rail={many || undefined} aria-label={label} {...rest}>{children}</List>
    {many && <div className="rail-bar" ref={bar} aria-hidden="true"><i /></div>}
  </>;
}
