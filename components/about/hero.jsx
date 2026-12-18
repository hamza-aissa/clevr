'use client';

import { motion, useReducedMotion } from 'motion/react';
import styles from './hero.module.css';

export default function AboutHero() {
  const reduced = useReducedMotion();

  return (
    <section className={styles.hero} aria-labelledby="about-hero-title" data-about-hero>
      <motion.div className={styles.content} initial={{ opacity: .65, y: 16 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduced ? 0 : .5, ease: [.16, 1, .3, 1] }}>
        <h1 id="about-hero-title" className={styles.headline}>On filme ce que vous<br />faites de mieux.</h1>
        <p className={styles.intro}>Agence de croissance digitale à La Marsa, depuis 2024. On aide les experts et les entreprises à montrer leur travail.</p>
      </motion.div>
    </section>
  );
}
