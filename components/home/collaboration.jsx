'use client';

import Link, { Arrow, Lines, useT } from '../i18n.jsx';
import { useId, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChatsCircleIcon } from '@phosphor-icons/react/dist/csr/ChatsCircle';
import { FrameCornersIcon } from '@phosphor-icons/react/dist/csr/FrameCorners';
import { VideoCameraIcon } from '@phosphor-icons/react/dist/csr/VideoCamera';
import { CheckIcon } from '@phosphor-icons/react/dist/csr/Check';
import { excerptUrl } from '../../lib/video.js';
import styles from '../../styles/collaboration.module.css';

const steps = [
  { title: 'On écoute.', copy: 'Votre activité, vos clients, vos objectifs.', Icon: ChatsCircleIcon },
  { title: 'On cadre.', copy: 'Formats, devis gratuit, planning.', Icon: FrameCornersIcon },
  { title: 'On crée.', copy: 'Script, tournage, montage, publication.', Icon: VideoCameraIcon },
];
// Fanned "contact sheet" of three projects; the whole panel opens /work.
// Default visuals, used when the CMS list "Visuels de « Voir nos créations »" is empty.
const defaultCreations = [
  { type: 'image', src: '/content/portfolio/darkafe/reel-2-a-la-maison-poster.jpg', alt: '' },
  { type: 'image', src: '/content/portfolio/remember-me/dsc00422.webp', alt: '' },
  { type: 'image', src: '/content/portfolio/archigora/reel-ads-poster.jpg', alt: '' },
];
const ease = [.16, 1, .3, 1];

export default function Collaboration({ creations }) {
  const t = useT();
  const photos = creations?.length ? creations : defaultCreations;
  const id = useId();
  const panelId = `${id}-visual`;
  const stepId = index => `${id}-step-${index}`;
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const touch = useRef(null);
  return <section className="home-section home-wrap" aria-labelledby={`${id}-title`}>
    <h2 id={`${id}-title`} className={styles.heading}><Lines text={t('Comment nous\ntravaillons.')} /></h2>
    <div className={styles.workspace}>
      <div className={styles.tabs} role="tablist" aria-orientation="vertical" aria-label={t('Les étapes de notre collaboration')}>
        {steps.map(({ title, copy, Icon }, i) => <button key={title} id={stepId(i)} type="button" role="tab" tabIndex={active === i ? 0 : -1} aria-selected={active === i} aria-controls={panelId} onClick={() => setActive(i)} onKeyDown={event => {
          const next = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? (i + 1) % 3 : event.key === 'ArrowUp' || event.key === 'ArrowLeft' ? (i + 2) % 3 : event.key === 'Home' ? 0 : event.key === 'End' ? 2 : null;
          if (next === null) return;
          event.preventDefault();
          setActive(next);
          document.getElementById(stepId(next))?.focus();
        }} className={active === i ? styles.active : ''}>
          <Icon size={28} weight={active === i ? 'duotone' : 'regular'} aria-hidden="true" />
          <span><strong>{t(title)}</strong><span>{t(copy)}</span></span>
          {active === i && <motion.span className={styles.tabDot} layoutId={`${id}-active-step`} transition={{ duration: .3 }} />}
        </button>)}
      </div>
      <div className={styles.canvas} id={panelId} role="tabpanel" aria-labelledby={stepId(active)}
        onTouchStart={event => { touch.current = [event.touches[0].clientX, event.touches[0].clientY]; }}
        onTouchEnd={event => {
          if (!touch.current) return;
          const x = event.changedTouches[0].clientX - touch.current[0];
          const y = event.changedTouches[0].clientY - touch.current[1];
          touch.current = null;
          if (Math.abs(x) > 48 && Math.abs(x) > Math.abs(y) * 1.5) setActive(current => Math.max(0, Math.min(2, current + (x < 0 ? 1 : -1))));
        }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} className={styles.scene} initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -8 }} transition={{ duration: .22, ease }}>
            {active === 0 ? <div className={styles.conversation}>
              <ChatsCircleIcon size={52} weight="duotone" aria-hidden="true" />
              <div className={styles.question}><Lines text={t('Qu’aimeriez-vous\nfaire comprendre ?')} /></div>
              <div className={styles.answer}><Lines text={t('Notre savoir-faire.\nEt ce qui nous rend différents.')} /></div>
            </div> : active === 1 ? <div className={styles.brief}>
              <FrameCornersIcon size={40} weight="duotone" aria-hidden="true" />
              <h3>{t('Un cadre clair.')}</h3>
              {['Un objectif précis', 'Les formats choisis', 'Un devis gratuit'].map(text => <div className={styles.briefLine} key={text}><CheckIcon size={20} aria-hidden="true" />{t(text)}</div>)}
              <div className={styles.formats}><span>{t('Film')}</span><span>{t('Reels')}</span><span>{t('Photo')}</span></div>
            </div> : <Link className={styles.creations} href="/work">
              <span className={styles.fan} aria-hidden="true">{photos.map(photo => photo.type === 'video'
                ? <video key={photo.src} src={excerptUrl(photo.src)} width="220" height="290" muted loop autoPlay playsInline preload="metadata" />
                : <img key={photo.src} src={photo.src} alt="" width="220" height="290" loading="lazy" decoding="async" />)}</span>
              <span className={styles.creationsText}>
                <span className={styles.creationsKicker}>{t('Reels · Films · Photos')}</span>
                <span className={styles.creationsTitle}>{t('Voir nos créations')} <Arrow /></span>
              </span>
            </Link>}
          </motion.div>
        </AnimatePresence>
      </div>
      {/* Phones: the tabs only carry their title, the sentence sits under the picture. */}
      <p className={styles.phoneCopy} aria-hidden="true">{t(steps[active].copy)}</p>
    </div>
  </section>;
}
