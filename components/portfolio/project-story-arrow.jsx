'use client';

import { useEffect, useRef } from 'react';
import { useInView, useReducedMotion } from 'motion/react';
import arrowData from '../../content/animations/arrow-right-hand-drawn.json';
import styles from '../../styles/project-detail.module.css';

function recolorShapes(shapes, color) {
  for (const shape of shapes ?? []) {
    if ((shape.ty === 'fl' || shape.ty === 'st') && shape.c?.a === 0) shape.c.k = color;
    if (shape.it) recolorShapes(shape.it, color);
  }
}

export default function ProjectStoryArrow() {
  const container = useRef(null);
  const animation = useRef(null);
  const visible = useInView(container, { amount: .5, once: true });
  const latestVisible = useRef(visible);
  const reduced = useReducedMotion();
  latestVisible.current = visible;

  useEffect(() => {
    if (reduced !== false) return;
    const element = container.current;
    let cancelled = false;
    let player;

    import('lottie-web/build/player/lottie_svg').then(({ default: lottie }) => {
      if (cancelled) return;
      const data = structuredClone(arrowData);
      const channels = getComputedStyle(element).color.match(/[\d.]+/g).slice(0, 3).map(channel => Number(channel) / 255);
      for (const layer of data.layers) recolorShapes(layer.shapes, [...channels, 1]);
      player = lottie.loadAnimation({
        container: element,
        renderer: 'svg',
        loop: false,
        autoplay: false,
        animationData: data,
        rendererSettings: { preserveAspectRatio: 'xMidYMid meet' },
      });
      animation.current = player;
      player.setSpeed(.8);
      player.addEventListener('DOMLoaded', () => {
        if (cancelled) return;
        element.querySelector('svg')?.setAttribute('viewBox', '190 300 1620 700');
        element.dataset.ready = 'true';
        if (latestVisible.current) player.play();
      });
    }).catch(() => {});

    return () => {
      cancelled = true;
      player?.destroy();
      animation.current = null;
      delete element.dataset.ready;
    };
  }, [reduced]);

  useEffect(() => {
    if (visible && !reduced) animation.current?.play();
    else animation.current?.pause();
  }, [visible, reduced]);

  return <span ref={container} className={styles.storyArrow} aria-hidden="true" />;
}
