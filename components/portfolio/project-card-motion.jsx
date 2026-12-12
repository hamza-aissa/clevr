'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationControls, useInView, useReducedMotion, useSpring } from 'motion/react';
import styles from '../../styles/work.module.css';

const spring = { stiffness: 180, damping: 24, mass: .6 };

export default function ProjectCardMotion({ href, index, image, children, cta = false }) {
  const element = useRef(null);
  const bounds = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(element, { once: true, amount: .08, margin: '0px 0px -30px 0px' });
  const entrance = useAnimationControls();
  const cover = useAnimationControls();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const scale = useSpring(1, spring);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (reduced) {
      entrance.set({ opacity: 1, y: 0 });
      cover.set({ scaleX: 0 });
      rotateX.jump(0);
      rotateY.jump(0);
      scale.jump(1);
      return;
    }
    if (inView) {
      const delay = window.matchMedia('(min-width: 701px)').matches ? (index % 2) * .12 : 0;
      entrance.start({ opacity: 1, y: 0, transition: { duration: .86, delay, ease: [.16, 1, .3, 1] } });
      cover.start({ scaleX: 0, transition: { duration: 1.05, delay, ease: [.76, 0, .24, 1] } });
    } else {
      entrance.set({ opacity: 0, y: 44 });
      cover.set({ scaleX: 1 });
    }
  }, [inView, reduced, index, entrance, cover, rotateX, rotateY, scale]);

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    setHovered(false);
  }

  return (
    <motion.li ref={element} className={styles.motionItem} initial={false} animate={entrance}
      onFocusCapture={() => {
        entrance.set({ opacity: 1, y: 0 });
        cover.set({ scaleX: 0 });
      }}>
      <motion.div className={styles.tilt} style={{ rotateX, rotateY, scale, transformPerspective: 900, willChange: hovered && !reduced ? 'transform' : 'auto' }}
        onPointerEnter={event => {
          if (reduced || event.pointerType !== 'mouse') return;
          bounds.current = element.current.getBoundingClientRect();
          setHovered(true);
          scale.set(1.02);
        }}
        onPointerMove={event => {
          if (reduced || event.pointerType !== 'mouse' || !bounds.current) return;
          const rect = bounds.current;
          const max = cta ? 3 : 4;
          rotateY.set(Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1)) * max);
          rotateX.set(-Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1)) * max);
        }} onPointerLeave={resetTilt} onPointerCancel={resetTilt}>
        <Link className={cta ? styles.projectCta : styles.card} href={href}>
          {image && <div className={styles.image}>
            {image}
            <motion.span className={styles.imageCover} aria-hidden="true" initial={false} animate={cover} style={{ scaleX: 0, originX: 1 }} />
          </div>}
          {children}
        </Link>
      </motion.div>
    </motion.li>
  );
}
