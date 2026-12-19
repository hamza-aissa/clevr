'use client';

import { useEffect, useId, useRef } from 'react';
import { animate, motion, useReducedMotion } from 'motion/react';
import styles from './filter-bar.module.css';

const ease = [.16, 1, .3, 1];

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
      element.toggleAttribute('data-before', element.scrollLeft > 4);
      element.toggleAttribute('data-after', element.scrollLeft < reach - 4);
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
    const target = button ? Math.max(0, Math.min(reach, button.offsetLeft - (element.clientWidth - button.offsetWidth) / 2)) : 0;
    const move = value => { element.scrollLeft = value; };
    glide.current?.stop();
    if (reduced) { move(target); return; }
    // On arrival the line slides a little and comes back: it shows that it can be swiped.
    if (arriving && target === 0) glide.current = animate(0, [0, Math.min(72, reach), 0], { duration: 1.3, delay: .7, times: [0, .42, 1], ease: 'easeInOut', onUpdate: move });
    else glide.current = animate(element.scrollLeft, target, { duration: .55, ease, onUpdate: move });
  }, [selected, reduced]);

  return <motion.div ref={bar} layoutScroll className={`${styles.bar} ${className}`} role="group" aria-label={label}>
    {items.map(item => {
      const active = item.id === selected;
      return <button key={item.id} type="button" aria-pressed={active} onClick={() => onSelect(item.id)}>
        {active && <motion.span className={styles.surface} layoutId={`${id}-filter`} transition={{ duration: reduced ? 0 : .45, ease }} />}
        <span>{item.label}</span>
      </button>;
    })}
  </motion.div>;
}
