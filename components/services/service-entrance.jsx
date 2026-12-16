'use client';

import { motion, useReducedMotion } from 'motion/react';

export default function ServiceEntrance({ children, className }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={{ opacity: .65, y: reduced ? 0 : 16 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: .15 }} transition={{ duration: reduced ? 0 : .5, ease: [.16, 1, .3, 1] }}>{children}</motion.div>;
}
