'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';
import styles from '../../styles/project-detail.module.css';

export default function CaseMotion({ children, className = '' }) {
  const container = useRef(null);
  const inView = useInView(container, { margin: '0px 0px -24px 0px', amount: 'some' });
  const reduced = useReducedMotion();
  const visible = inView || reduced;

  return <div ref={container} data-scroll-reveal className={`${styles.caseReveal} ${className}`}>
    <motion.div data-case-entrance initial={false}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: .2, y: 72 }}
      transition={{ duration: reduced ? 0 : .85, ease: [.16, 1, .3, 1] }}
      onAnimationComplete={() => window.dispatchEvent(new Event('clevr:reveal'))}>
      {children}
    </motion.div>
  </div>;
}
