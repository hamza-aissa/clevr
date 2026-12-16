'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChatsCircleIcon } from '@phosphor-icons/react/dist/csr/ChatsCircle';
import { FrameCornersIcon } from '@phosphor-icons/react/dist/csr/FrameCorners';
import { VideoCameraIcon } from '@phosphor-icons/react/dist/csr/VideoCamera';
import { CheckIcon } from '@phosphor-icons/react/dist/csr/Check';
import styles from '../../styles/collaboration.module.css';

const steps = [
  { title: 'On échange.', copy: 'Votre activité, vos objectifs, votre besoin.', Icon: ChatsCircleIcon },
  { title: 'On cadre.', copy: 'Les formats, le périmètre, la direction.', Icon: FrameCornersIcon },
  { title: 'On crée.', copy: 'Des contenus pensés pour vos canaux.', Icon: VideoCameraIcon },
];
const photos = [
  { src: '/content/portfolio/landalucci/case-study/qamraya-scene.jpg', alt: 'Une scène du film Qamraya pour Landalucci' },
  { src: '/content/portfolio/first-step/bts-pain-poster.jpg', alt: 'Une image du contenu First Step Immobilière' },
];
const ease = [.16, 1, .3, 1];

export default function Collaboration() {
  const id = useId();
  const panelId = `${id}-visual`;
  const stepId = index => `${id}-step-${index}`;
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  return <section className="home-section home-wrap" aria-labelledby={`${id}-title`}>
    <h2 id={`${id}-title`} className={styles.heading}>Un projet ensemble.<br />Un cadre clair.</h2>
    <div className={styles.workspace}>
      <div className={styles.tabs} role="tablist" aria-orientation="vertical" aria-label="Les étapes de notre collaboration">
        {steps.map(({ title, copy, Icon }, i) => <button key={title} id={stepId(i)} type="button" role="tab" tabIndex={active === i ? 0 : -1} aria-selected={active === i} aria-controls={panelId} onClick={() => setActive(i)} onKeyDown={event => {
          const next = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? (i + 1) % 3 : event.key === 'ArrowUp' || event.key === 'ArrowLeft' ? (i + 2) % 3 : event.key === 'Home' ? 0 : event.key === 'End' ? 2 : null;
          if (next === null) return;
          event.preventDefault();
          setActive(next);
          document.getElementById(stepId(next))?.focus();
        }} className={active === i ? styles.active : ''}>
          <Icon size={28} weight={active === i ? 'duotone' : 'regular'} aria-hidden="true" />
          <span><strong>{title}</strong><span>{copy}</span></span>
          {active === i && <motion.span className={styles.tabDot} layoutId={`${id}-active-step`} transition={{ duration: .3 }} />}
        </button>)}
      </div>
      <div className={styles.canvas} id={panelId} role="tabpanel" aria-labelledby={stepId(active)}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div key={active} className={styles.scene} initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -8 }} transition={{ duration: .22, ease }}>
            {active === 0 ? <div className={styles.conversation}>
              <ChatsCircleIcon size={52} weight="duotone" aria-hidden="true" />
              <div className={styles.question}>Qu’aimeriez-vous<br />faire comprendre ?</div>
              <div className={styles.answer}>Notre savoir-faire.<br />Et ce qui nous rend différents.</div>
              <p>Tout commence par vous écouter.</p>
            </div> : active === 1 ? <div className={styles.brief}>
              <FrameCornersIcon size={40} weight="duotone" aria-hidden="true" />
              <h3>Une direction partagée.</h3>
              {['Un objectif précis', 'Des formats adaptés', 'Un périmètre défini ensemble'].map(text => <div className={styles.briefLine} key={text}><CheckIcon size={20} aria-hidden="true" />{text}</div>)}
              <div className={styles.formats}><span>Film</span><span>Reels</span><span>Photo</span></div>
            </div> : <div className={styles.deliverables}>
              <div className={styles.deliverableImages}>{photos.map(photo => <img key={photo.src} src={photo.src} alt={photo.alt} width="220" height="260" loading="lazy" />)}</div>
              <h3>Prêts à prendre leur place.</h3><p>Le bon contenu. Au bon format.</p>
            </div>}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  </section>;
}
