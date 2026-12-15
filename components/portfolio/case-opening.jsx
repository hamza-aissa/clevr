'use client';

import { useEffect, useRef } from 'react';
import { motion, stagger, useAnimate, useReducedMotion } from 'motion/react';
import styles from '../../styles/project-detail.module.css';

export default function CaseOpening({ children }) {
  const [scope, animate] = useAnimate();
  const sequence = useRef(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const animation = animate([
      ['[data-case-title]', { opacity: [.65, 1], y: [16, 0] }, { duration: .55, at: 0 }],
      ['[data-case-copy]', { opacity: [.65, 1], y: [10, 0] }, { duration: .45, delay: stagger(.06), at: .08 }],
    ], { defaultTransition: { ease: [.16, 1, .3, 1] } });
    sequence.current = animation;
    return () => animation.complete();
  }, [reduced, animate]);

  return <div ref={scope} className={styles.opening} onFocusCapture={() => sequence.current?.complete()}>
    <motion.div className={styles.intro} initial={false}>{children}</motion.div>
  </div>;
}
