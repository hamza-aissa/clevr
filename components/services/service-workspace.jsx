'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { TargetIcon } from '@phosphor-icons/react/dist/csr/Target';
import { PencilLineIcon } from '@phosphor-icons/react/dist/csr/PencilLine';
import { VideoCameraIcon } from '@phosphor-icons/react/dist/csr/VideoCamera';
import { FilmStripIcon } from '@phosphor-icons/react/dist/csr/FilmStrip';
import { PaperPlaneTiltIcon } from '@phosphor-icons/react/dist/csr/PaperPlaneTilt';
import { MagnifyingGlassIcon } from '@phosphor-icons/react/dist/csr/MagnifyingGlass';
import { SlidersHorizontalIcon } from '@phosphor-icons/react/dist/csr/SlidersHorizontal';
import styles from '../../app/services/[slug]/service.module.css';

const icons = { strategie: TargetIcon, 'scripts-scenarios': PencilLineIcon, tournage: VideoCameraIcon, montage: FilmStripIcon, publication: PaperPlaneTiltIcon, analyse: MagnifyingGlassIcon, amelioration: SlidersHorizontalIcon };

export default function ServiceWorkspace({ service, detail, panels }) {
  const id = useId();
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const Icon = icons[service.id];
  const panel = panels[active];
  const select = index => {
    setActive(index);
    document.getElementById(`${id}-tab-${index}`)?.focus({ preventScroll: true });
  };

  return <section className={styles.workspace} id="service-scope" aria-labelledby={`${id}-title`}>
    <div className={styles.workspaceIntro}>
      <h2 id={`${id}-title`}>{detail.challenge.title}</h2>
      <p>{detail.challenge.body}</p>
    </div>
    <div role="tablist" aria-label="Explorer le périmètre du service" className={styles.tabs}>
      {panels.map((item, index) => <button key={item.label} type="button" role="tab" id={`${id}-tab-${index}`} aria-selected={active === index}
        aria-controls={`${id}-panel`} tabIndex={active === index ? 0 : -1} onClick={() => setActive(index)}
        onKeyDown={event => {
          const next = event.key === 'ArrowRight' ? (index + 1) % panels.length : event.key === 'ArrowLeft' ? (index + panels.length - 1) % panels.length : event.key === 'Home' ? 0 : event.key === 'End' ? panels.length - 1 : null;
          if (next === null) return;
          event.preventDefault(); select(next);
        }}>
        {item.label}
        {active === index && <motion.span className={styles.tabIndicator} layoutId={`${id}-indicator`} transition={{ duration: reduced ? 0 : .3, ease: [.16, 1, .3, 1] }} />}
      </button>)}
    </div>
    <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-tab-${active}`} className={styles.panel}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={active} className={styles.panelContent} initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: reduced ? 0 : -8 }} transition={{ duration: .2, ease: [.16, 1, .3, 1] }}>
          <div className={styles.panelCopy}><h3>{service.deliverables[active]}</h3><p>{detail.bodies[active]}</p></div>
          <div className={styles.scopeReading}>
            <Icon size={48} weight="duotone" aria-hidden="true" />
            <h4>{panel.title}</h4>
            <ul>{panel.items.map(item => <li key={item}>{item}</li>)}</ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
    <p className={styles.scopeNote}>Le périmètre se définit ensemble, à partir de votre besoin.</p>
  </section>;
}
