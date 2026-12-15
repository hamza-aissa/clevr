'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import MediaDialog from './media-dialog.jsx';
import styles from '../../styles/project-visual.module.css';
import CaseMotion from './case-motion.jsx';

export default function VisualExplorer({ evidence }) {
  const [active, setActive] = useState(0);
  const panelId = useId();
  const reduced = useReducedMotion();
  const slide = evidence.slides[active];
  const screenshot = slide.screenshot;

  return (
    <CaseMotion><section className={`${styles.explorer} ${styles.resultsExplorer}`} id="project-visual-story" aria-labelledby="visual-story-title">
      <div className={styles.explorerHeading}><h2 id="visual-story-title">{evidence.title}</h2></div>
      <div className={styles.explorerLayout}>
        <div className={styles.explorerCopy}>
          <div className={styles.choices} aria-label="Explorer les résultats">
            {evidence.slides.map((item, index) => <button type="button" key={item.label} aria-pressed={active === index}
              aria-controls={panelId} onClick={() => setActive(index)}>{item.label}</button>)}
          </div>
          <div className={styles.selectedCopy} aria-live="polite" aria-atomic="true"><h3>{slide.title}</h3><p>{slide.body}</p></div>
        </div>
        <div id={panelId} className={styles.resultsStage}>
          <p className={styles.resultPlaceholder}>Capture d’exemple — à remplacer par les résultats du client</p>
          <AnimatePresence initial={false} mode="wait"><motion.div key={active} className={styles.stageContent}
            initial={{ opacity: 0, y: reduced ? 0 : 14 }} animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -8 }} transition={{ duration: reduced ? 0 : .2, ease: [.16, 1, .3, 1] }}>
            <figure className={styles.resultsFigure}>
              <MediaDialog item={screenshot} triggerClass={styles.resultsImageButton} label="Agrandir la capture d’exemple">
                <img src={screenshot.src} alt={screenshot.alt} width={screenshot.width} height={screenshot.height} loading="lazy" decoding="async" />
                <span className={styles.resultExpand} aria-hidden="true">Agrandir</span>
              </MediaDialog>
              <figcaption className={styles.resultCredit}>
                <a href={screenshot.source} target="_blank" rel="noreferrer">{screenshot.author} / Wikimedia Commons</a>
                {' · '}<a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>
              </figcaption>
            </figure>
          </motion.div></AnimatePresence>
        </div>
      </div>
    </section></CaseMotion>
  );
}
