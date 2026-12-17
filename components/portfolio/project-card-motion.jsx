'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { motion, useAnimationControls, useInView, useReducedMotion, useSpring } from 'motion/react';
import styles from '../../styles/work.module.css';

const spring = { stiffness: 110, damping: 24, mass: .8 };
// The cover unveils upwards while its artwork settles into place.
const veiled = 'inset(100% 0% 0% 0% round 14px)';
const unveiled = 'inset(0% 0% 0% 0% round 14px)';
// Cards are rendered (server side too) in their hidden starting state, so they
// never flash fully visible before the entrance. Without JavaScript, the
// <noscript> rule in project-grid.jsx shows them; reduced motion is handled in CSS.
const hidden = { opacity: 0, y: 28 };

export default function ProjectCardMotion({ href, image, children, cta = false }) {
  const element = useRef(null);
  const bounds = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(element, { once: true, amount: .08, margin: '0px 0px -30px 0px' });
  const entrance = useAnimationControls();
  const reveal = useAnimationControls();
  const artwork = useAnimationControls();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);
  const scale = useSpring(1, spring);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    if (reduced) {
      entrance.set({ opacity: 1, y: 0 });
      reveal.set({ clipPath: unveiled });
      artwork.set({ scale: 1 });
      rotateX.jump(0);
      rotateY.jump(0);
      scale.jump(1);
      return;
    }
    if (inView) {
      // No per-card delay: both cards of a row share the same height and start together.
      entrance.start({ opacity: 1, y: 0, transition: { duration: 1.1, ease: [.16, 1, .3, 1] } });
      reveal.start({ clipPath: unveiled, transition: { duration: 1.25, ease: [.76, 0, .18, 1] } });
      artwork.start({ scale: 1, transition: { duration: 1.9, ease: [.16, 1, .3, 1] } });
    } else {
      entrance.set(hidden);
      reveal.set({ clipPath: veiled });
      artwork.set({ scale: 1.16 });
    }
  }, [inView, reduced, entrance, reveal, artwork, rotateX, rotateY, scale]);

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    setHovered(false);
  }

  return (
    <motion.li ref={element} className={styles.motionItem} data-card-motion initial={hidden} animate={entrance}
      onFocusCapture={() => {
        entrance.set({ opacity: 1, y: 0 });
        reveal.set({ clipPath: unveiled });
        artwork.set({ scale: 1 });
      }}>
      <motion.div className={styles.tilt} style={{ rotateX, rotateY, scale, transformPerspective: 900, willChange: hovered && !reduced ? 'transform' : 'auto' }}
        onPointerEnter={event => {
          if (reduced || event.pointerType !== 'mouse') return;
          bounds.current = element.current.getBoundingClientRect();
          setHovered(true);
          scale.set(1.01);
        }}
        onPointerMove={event => {
          if (reduced || event.pointerType !== 'mouse' || !bounds.current) return;
          const rect = bounds.current;
          const max = cta ? 1.5 : 2;
          rotateY.set(Math.max(-1, Math.min(1, (event.clientX - rect.left) / rect.width * 2 - 1)) * max);
          rotateX.set(-Math.max(-1, Math.min(1, (event.clientY - rect.top) / rect.height * 2 - 1)) * max);
        }} onPointerLeave={resetTilt} onPointerCancel={resetTilt}>
        <Link className={cta ? styles.projectCta : styles.card} href={href}>
          {image && <div className={styles.image}>
            <motion.div className={styles.reveal} data-card-reveal initial={{ clipPath: veiled }} animate={reveal}>
              <motion.div className={styles.artwork} data-card-artwork initial={{ scale: 1.16 }} animate={artwork}>{image}</motion.div>
            </motion.div>
          </div>}
          {children}
        </Link>
      </motion.div>
    </motion.li>
  );
}
