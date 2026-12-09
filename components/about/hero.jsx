'use client';

import { motion, useReducedMotion } from 'motion/react';

const headlineLines = ['Votre réalité.', 'Notre point', 'de départ.'];

export default function AboutHero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="page-hero about-hero grid min-h-[100svh] grid-cols-[minmax(0,1.65fr)_minmax(240px,.7fr)] content-center items-end gap-[6vw] bg-surface px-[7vw] pb-[12vh] pt-[24vh] text-foreground mobile:min-h-[95svh] mobile:grid-cols-1 mobile:gap-[36px] mobile:px-[6vw] mobile:pb-[10vh] mobile:pt-[22vh]">
      <h1
        aria-label="Votre réalité. Notre point de départ."
        className="min-w-0 text-[clamp(3rem,7.6vw,7.5rem)] font-semibold leading-[.94] tracking-[-.06em] mobile:text-[clamp(3rem,10.5vw,5rem)]"
      >
        {headlineLines.map((line, index) => (
          <span key={line} className="block overflow-hidden pb-[.14em]">
            <motion.span
              className="about-hero-line block"
              initial={{ transform: 'translateY(115%)' }}
              animate={{ transform: 'translateY(0)' }}
              transition={shouldReduceMotion
                ? { duration: 0 }
                : { duration: 0.72, delay: 0.1 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
            >
              {index === 0 ? line : <em className="text-green">{line}</em>}
            </motion.span>
          </span>
        ))}
      </h1>
      {/* Mount-only entrance: the introduction follows the headline, then rests. */}
      <motion.p
        className="about-hero-intro max-w-[24rem] pb-[.35em] text-[18px] leading-[1.65] text-muted mobile:text-[15px]"
        initial={{ opacity: 0, transform: 'translateY(18px)' }}
        animate={{ opacity: 1, transform: 'translateY(0)' }}
        transition={shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.55, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        Clevr Agency accompagne les experts et les entreprises établies dont la présence en ligne ne reflète pas encore la qualité du travail.
      </motion.p>
    </section>
  );
}
