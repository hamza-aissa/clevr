'use client';

import { useEffect, useId, useRef } from 'react';
import { animate, motion, useReducedMotion } from 'motion/react';
import styles from './filter-bar.module.css';

const ease = [.16, 1, .3, 1];
// 1 from left to right, -1 in Arabic, where scrollLeft goes from 0 down to -reach.
const reading = element => getComputedStyle(element).direction === 'rtl' ? -1 : 1;
const limit = (element, value) => {
  const reach = element.scrollWidth - element.clientWidth;
  return reading(element) === 1 ? Math.max(0, Math.min(reach, value)) : Math.max(-reach, Math.min(0, value));
};

// Filters of the Projets and Actualités pages. On a computer: centred buttons, on as many
// lines as needed. On a phone: one line to swipe. The green pill slides to the chosen
// filter, which comes to the middle, and the edges fade where there is more to see.
export default function FilterBar({ items, selected, onSelect, label, className = '' }) {
  const bar = useRef(null);
  const glide = useRef(null);
  const first = useRef(true);
  const reduced = useReducedMotion();
  const id = useId();

  useEffect(() => {
    const element = bar.current;
    const update = () => {
      const reach = element.scrollWidth - element.clientWidth;
      const position = Math.abs(element.scrollLeft); // negative from right to left
      for (const node of [element, element.parentElement]) {
        node.toggleAttribute('data-before', position > 4);
        node.toggleAttribute('data-after', position < reach - 4);
      }
    };
    const stop = () => glide.current?.stop();
    update();
    element.addEventListener('scroll', update, { passive: true });
    element.addEventListener('pointerdown', stop);
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => {
      stop();
      element.removeEventListener('scroll', update);
      element.removeEventListener('pointerdown', stop);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const element = bar.current;
    const reach = element.scrollWidth - element.clientWidth;
    const arriving = first.current;
    first.current = false;
    if (reach <= 4) return;
    const button = element.querySelector('[aria-pressed=true]');
    const place = button?.getBoundingClientRect(), frame = element.getBoundingClientRect();
    const target = button ? limit(element, element.scrollLeft + place.left + place.width / 2 - frame.left - frame.width / 2) : 0;
    const move = value => { element.scrollLeft = value; };
    glide.current?.stop();
    if (reduced) { move(target); return; }
    // On arrival the line slides a little and comes back: it shows that it can be swiped.
    if (arriving && target === 0) glide.current = animate(0, [0, limit(element, reading(element) * 72), 0], { duration: 1.3, delay: .7, times: [0, .42, 1], ease: 'easeInOut', onUpdate: move });
    else glide.current = animate(element.scrollLeft, target, { duration: .55, ease, onUpdate: move });
  }, [selected, reduced]);

  // The arrows only exist on phones: they say that the line goes on, and move it along.
  function advance(direction) {
    const element = bar.current;
    const target = limit(element, element.scrollLeft + reading(element) * direction * element.clientWidth * .65);
    glide.current?.stop();
    if (reduced) element.scrollLeft = target;
    else glide.current = animate(element.scrollLeft, target, { duration: .6, ease, onUpdate: value => { element.scrollLeft = value; } });
  }

  return <div className={`${styles.frame} ${className}`}>
  <motion.div ref={bar} layoutScroll className={styles.bar} role="group" aria-label={label}>
    {items.map(item => {
      const active = item.id === selected;
      return <button key={item.id} type="button" aria-pressed={active} onClick={() => onSelect(item.id)}>
        {active && <motion.span className={styles.surface} layoutId={`${id}-filter`} transition={{ duration: reduced ? 0 : .45, ease }} />}
        <span>{item.label}</span>
      </button>;
    })}
  </motion.div>
    {/* Keyboard and screen readers already reach every filter. */}
    {[-1, 1].map(direction => <button key={direction} type="button" className={styles.arrow} data-direction={direction < 0 ? 'before' : 'after'} tabIndex={-1} aria-hidden="true" onClick={() => advance(direction)}>
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d={direction < 0 ? 'm15 5-7 7 7 7' : 'm9 5 7 7-7 7'} /></svg>
    </button>)}
  </div>;
}
