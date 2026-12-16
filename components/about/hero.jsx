'use client';

import { motion, useReducedMotion } from 'motion/react';
import styles from './hero.module.css';

export default function AboutHero() {
  const reduced = useReducedMotion();

  return (
    <section className={styles.hero} aria-labelledby="about-hero-title" data-about-hero>
      <motion.div className={styles.content} initial={{ opacity: .65, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : .5, ease: [.16, 1, .3, 1] }}>
        <h1 id="about-hero-title" className={styles.headline}>Votre réalité.<br />Notre point de départ.</h1>
        <p className={styles.intro}>Clevr Agency accompagne les experts et les entreprises établies dont la présence en ligne ne reflète pas encore la qualité du travail.</p>
      </motion.div>
    </section>
  );
}
