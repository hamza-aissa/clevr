'use client';

import { motion, useReducedMotion } from 'motion/react';

export default function ServiceReveal({ children, className }) {
  const reduced = useReducedMotion();
  return (
    <motion.div className={className}
      initial={{ opacity: .65, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }}
      transition={{ duration: reduced ? 0 : .45, ease: [.22, 1, .36, 1] }}>
      {children}
    </motion.div>
  );
}
