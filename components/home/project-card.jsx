'use client';

import { motion, useReducedMotion } from 'motion/react';

export default function ProjectCard({ slug, name, image, alt, status, need, contribution }) {
  const reduced = useReducedMotion();
  return (
    <motion.a href={`/work/${slug}`} className="home-project" initial={false}
      whileHover={reduced ? undefined : 'active'} whileFocus={reduced ? undefined : 'active'}
      aria-label={`Découvrir ${name} : ${status}`}>
      <div className="home-project-image">
        <motion.img src={image} alt={alt} width="720" height="1280" loading="lazy" decoding="async"
          variants={{ active: { scale: 1.045 } }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }} />
      </div>
      <div className="home-project-title"><h3>{name}</h3></div>
      <p className="home-project-status">{status}</p>
      <p className="home-project-need">{need}</p>
      <p className="home-project-contribution">{contribution}</p>
    </motion.a>
  );
}
