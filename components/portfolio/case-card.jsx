'use client';

import Link, { Arrow, useT } from '../i18n.jsx';
import { useEffect, useRef } from 'react';
import { motion, PresenceContext, useAnimationControls, useInView, useReducedMotion } from 'motion/react';
import styles from '../../styles/case-card.module.css';

const MotionLink = motion.create(Link);
// The card unveils upwards while its logo settles into place (the entrance of the
// first Projets page). The final inset is negative so the hover shadow is not clipped.
const veiled = 'inset(100% 0px 0px 0px round 20px)';
const unveiled = 'inset(-60px -60px -60px -60px round 20px)';

// Case-study card: the client's logo on the green or white Clevr background.
// `tone` alternates along the row, so two neighbours never look the same.
// The filtered page cancels the first entrance of everything inside it (initial={false}):
// the cards step out of that context to keep theirs.
export default function CaseCard(props) {
  return <PresenceContext.Provider value={null}><Card {...props} /></PresenceContext.Provider>;
}

function Card({ slug, name, kind, text, proof, tone = 'vert', action = 'Lire l’étude de cas', order = 0 }) {
  const t = useT();
  const element = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(element, { once: true, amount: .15 });
  const entrance = useAnimationControls();
  const reveal = useAnimationControls();
  const artwork = useAnimationControls();

  useEffect(() => {
    if (reduced) {
      entrance.set({ opacity: 1, y: 0 });
      reveal.set({ clipPath: unveiled });
      artwork.set({ scale: 1 });
      return;
    }
    if (!inView) return;
    const delay = order * .12;
    entrance.start({ opacity: 1, y: 0, transition: { duration: .8, delay, ease: [.16, 1, .3, 1] } });
    reveal.start({ clipPath: unveiled, transition: { duration: .95, delay, ease: [.76, 0, .18, 1] } });
    artwork.start({ scale: 1, transition: { duration: 1.4, delay, ease: [.16, 1, .3, 1] } });
  }, [inView, reduced, order, entrance, reveal, artwork]);

  return <motion.div ref={element} className={styles.frame} data-case-card initial={{ opacity: 0, y: 28 }} animate={entrance}>
    {/* Hidden before the entrance: stay visible without JavaScript. */}
    <noscript><style>{'[data-case-card],[data-case-card] *{opacity:1!important;transform:none!important;clip-path:none!important}'}</style></noscript>
    <MotionLink className={styles.card} draggable={false} href={`/work/${slug}`} data-tone={tone} style={{ backgroundImage: `url(/content/covers/fonds/${tone}.svg)` }}
      initial={{ clipPath: veiled }} animate={reveal} onFocus={() => { entrance.set({ opacity: 1, y: 0 }); reveal.set({ clipPath: unveiled }); artwork.set({ scale: 1 }); }}>
      <motion.span className={styles.logo} initial={{ scale: 1.35 }} animate={artwork}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`/content/logos/${slug}${tone === 'vert' ? '-clair' : ''}.svg`} alt={t('Logo de {name}', { name })} width="400" height="240" decoding="async" />
      </motion.span>
      <span className={styles.text}>
        <span className={styles.kind}>{kind}</span>
        <span className={styles.name}>{name}</span>
        <span className={styles.body}>{text}</span>
        {proof && <span className={styles.proof}>{proof}</span>}
        <span className={styles.action}>{t(action)} <Arrow /></span>
      </span>
    </MotionLink>
  </motion.div>;
}
