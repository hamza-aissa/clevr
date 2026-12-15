'use client';

import { motion, useReducedMotion } from 'motion/react';
import styles from '../../styles/project-approach.module.css';

export default function ProjectApproach({ rows, closing }) {
  const reduced = useReducedMotion();

  return (
    <section className={styles.approach} aria-labelledby="project-approach-title">
      <h2 id="project-approach-title">Notre approche.</h2>
      <div className={styles.reading}>
        <div className={styles.rows}>
          {rows.map((row, index) => <motion.article key={row.title} className={styles.row} data-approach-row
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: .35, margin: '0px 0px -48px 0px' }}
            transition={{ duration: reduced ? 0 : .48, delay: reduced ? 0 : index * .08, ease: [.22, 1, .36, 1] }}>
            <h3>{row.title}</h3>
            <p>{row.body}</p>
            {row.note && <p className={styles.note}>{row.note}</p>}
          </motion.article>)}
        </div>
        {closing && <p className={styles.closing}>{closing}</p>}
      </div>
    </section>
  );
}
