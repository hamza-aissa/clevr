'use client';

import { motion, useReducedMotion } from 'motion/react';
import styles from '../../styles/blog.module.css';

export default function BlogReveal({ children, className }) {
  const reduced = useReducedMotion();
  return <motion.div className={[styles.reveal, className].filter(Boolean).join(' ')} initial={{ opacity: .65, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: .15 }} transition={{ duration: reduced ? 0 : .5, ease: [.16, 1, .3, 1] }}>{children}</motion.div>;
}
