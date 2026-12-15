'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, stagger, useAnimate, useInView, useReducedMotion } from 'motion/react';
import ProjectMedia from './project-media.jsx';
import { TrendUpIcon } from '@phosphor-icons/react/dist/csr/TrendUp';
import styles from '../../styles/project-media-carousel.module.css';

function taglineLines(text) {
  const words = text.replace(/[.!?]+$/, '').split(/\s+/);
  const count = Math.min(3, words.length);
  return Array.from({ length: count }, (_, i) => words.splice(0, Math.ceil(words.length / (count - i))).join(' '));
}

export default function ProjectMediaCarousel({ items, name, tagline, results }) {
  const [scope, animate] = useAnimate();
  const inView = useInView(scope, { once: true, amount: .45 });
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);
  const [docked, setDocked] = useState(false);
  const [replay, setReplay] = useState(0);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [perPage, setPerPage] = useState(3);
  const pointer = useRef(null);
  const swiped = useRef(false);
  const sequence = useRef(null);
  const run = useRef(0);
  const pages = Math.ceil(items.length / perPage);
  const visibleItems = items.slice(index * perPage, (index + 1) * perPage);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 600px)');
    const update = () => { setPerPage(query.matches ? 1 : 3); setIndex(0); };
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (reduced) { setDocked(true); setReady(true); return; }
    if (!inView || reduced === null) return;
    const currentRun = ++run.current;
    setDocked(false);
    setReady(false);
    const lift = scope.current.clientHeight * -.25;
    const animation = animate([
      ['[data-edit-line]', { y: ['110%', '0%'] }, { duration: .7, delay: stagger(.11), at: 0 }],
      ['[data-edit-title]', { y: [0, lift], opacity: 1 }, { duration: .85, at: 1, ease: [.76, 0, .24, 1] }],
      ['[data-edit-image]', { scale: [0, .26, .26, 1] },
        { duration: 2.5, times: [0, .22, .58, 1], at: 1.35, ease: [.76, 0, .24, 1] }],
      ['[data-edit-photo]', { scale: [1.18, 1] }, { duration: 1.05, at: 2.8 }],
      ['[data-edit-title]', { opacity: [1, 0] }, { duration: .3, at: 3.05 }],
      ['[data-edit-brand]', { y: ['110%', '0%'], opacity: 1 }, { duration: .65, at: 3.25 }],

    ], { defaultTransition: { ease: [.16, 1, .3, 1] } });
    sequence.current = animation;
    animation.then(() => { if (run.current === currentRun) setDocked(true); });
    return () => { run.current++; animation.stop(); };
  }, [inView, reduced, animate, scope, replay]);

  function select(next) {
    run.current++;
    sequence.current?.complete();
    setDocked(true);
    setReady(true);
    setDirection(next < index ? -1 : 1);
    setIndex((next + pages) % pages);
  }
  function playAgain() {
    sequence.current?.stop();
    run.current++;
    setIndex(0);
    setDocked(false);
    setReady(false);
    setReplay(value => value + 1);
  }

  return (
    <div className={styles.carousel} role="region" aria-roledescription="carrousel" aria-label={`Réalisations : ${name}`}
      onKeyDown={event => {
        if (event.target.closest('video, dialog')) return;
        if (event.key === 'ArrowRight') { event.preventDefault(); select(index + 1); }
        if (event.key === 'ArrowLeft') { event.preventDefault(); select(index - 1); }
        if (event.key === 'Home') { event.preventDefault(); select(0); }
        if (event.key === 'End') { event.preventDefault(); select(pages - 1); }
      }}>
      <div ref={scope} className={styles.stage} data-media-stage
        onClickCapture={event => {
          if (swiped.current) { event.preventDefault(); event.stopPropagation(); swiped.current = false; }
        }}
        onPointerDown={event => {
          swiped.current = false;
          pointer.current = event.target.closest('video, dialog') ? null : { x: event.clientX, y: event.clientY };
        }}
        onPointerCancel={() => { pointer.current = null; }}
        onPointerUp={event => {
          if (!pointer.current) return;
          const dx = event.clientX - pointer.current.x;
          const dy = event.clientY - pointer.current.y;
          pointer.current = null;
          if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            swiped.current = true;
            select(index + (dx < 0 ? 1 : -1));
          }
        }}>
        <AnimatePresence initial={false} mode="popLayout" custom={direction}>
          <motion.div key={`${replay}-${index}`} className={styles.slide} custom={direction}
            variants={{ enter: d => ({ x: reduced ? 0 : `${d * 100}%`, opacity: reduced ? 0 : 1 }),
              current: { x: 0, opacity: 1 }, exit: d => ({ x: reduced ? 0 : `${d * -100}%`, opacity: reduced ? 0 : 1 }) }}
            initial={index === 0 ? false : 'enter'} animate="current" exit="exit"
            transition={{ duration: reduced ? 0 : .65, ease: [.76, 0, .24, 1] }}
            role="group" aria-roledescription="diapositive" aria-label={`Page ${index + 1} sur ${pages}`}>
            {visibleItems.map((item, slot) => slot === 0 && index === 0 ? (
              <motion.div key={item.src} layout className={`${styles.firstTile} ${docked ? styles.docked : styles.centered} ${ready ? styles.settled : ''}`}
                transition={{ layout: { duration: reduced ? 0 : .9, ease: [.76, 0, .24, 1] } }}
                onLayoutAnimationComplete={() => { if (docked) setReady(true); }}>
                {!ready && <div className={styles.introCopy} aria-hidden="true">
                  <div className={styles.folio}><span>{name}</span><span>Clevr Agency</span></div>
                  <div className={styles.title} data-edit-title>
                    {taglineLines(tagline).map((line, i) => <span className={styles.lineMask} key={i}><span data-edit-line>{line}</span></span>)}
                  </div>
                </div>}
                <div className={styles.introImage} data-edit-image inert={!ready}>
                  <div className={styles.mediaPhoto} data-edit-photo>
                    <ProjectMedia item={item} controls={ready} />
                  </div>
                  <motion.div className={styles.brandMask} aria-hidden="true" animate={{ opacity: ready ? 0 : 1 }} transition={{ duration: .3 }}>
                    <span data-edit-brand style={{ fontSize: `${Math.min(18, 145 / name.length)}cqw` }}>{name}</span>
                  </motion.div>
                </div>
              </motion.div>
            ) : (
              <motion.div key={item.src} className={styles.mediaTile}
                initial={index === 0 && !reduced ? { x: '110%', opacity: 0 } : false}
                animate={{ x: docked ? 0 : '110%', opacity: docked ? 1 : 0 }}
                transition={{ duration: reduced ? 0 : .85, delay: ready ? 0 : .3 + slot * .12, ease: [.76, 0, .24, 1] }}
                inert={!docked}>
                <ProjectMedia item={item} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
      {ready && visibleItems.some(item => item.type === 'video') && results?.metrics?.length > 0 && (
        <div className={styles.videoResultsGrid}>
          {visibleItems.map(item => <div key={item.src}>
            {item.type === 'video' && <VideoResults results={item.results ?? results} projectLevel={!item.results} />}
          </div>)}
        </div>
      )}
      <div className={styles.toolbar}>
        <div className={styles.navigation}>
          <button type="button" onClick={() => select(index - 1)} disabled={pages < 2} aria-label="Médias précédents"><Arrow previous /></button>
          <span aria-live="polite" aria-atomic="true">{index * perPage + 1}{visibleItems.length > 1 ? `–${Math.min((index + 1) * perPage, items.length)}` : ''} / {items.length}</span>
          <button type="button" onClick={() => select(index + 1)} disabled={pages < 2} aria-label="Médias suivants"><Arrow /></button>
        </div>
        {!(ready && reduced) && <button className={styles.replay} type="button" onClick={playAgain}>Rejouer l’animation <span aria-hidden="true">↻</span></button>}
      </div>

    </div>
  );
}

function Arrow({ previous = false }) {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" style={previous ? { rotate: '180deg' } : undefined}><path d="M4 12h16m-6-6 6 6-6 6" /></svg>;
}

const metricLabels = {
  'Croissance de l’audience': 'Audience',
  'Taux d’engagement': 'Engagement',
  'Vues cumulées': 'Vues',
  'Personnes touchées': 'Audience',
  'Visites du site': 'Trafic',
  'Demandes qualifiées': 'Contacts',
};

function VideoResults({ results, projectLevel }) {
  const metrics = results.profile === 'content' ? [results.metrics[2], results.metrics[1]] : results.metrics.slice(0, 2);
  const context = [projectLevel ? 'Repères du projet' : 'Résultats de la vidéo', results.isPlaceholder ? 'chiffres provisoires' : null].filter(Boolean).join(' · ');
  return <div className={styles.videoResults} data-video-results role="group" aria-label={context}>
    <span className={styles.resultsContext}>{context}</span>
    <div className={styles.resultBadges}>
      {metrics.filter(Boolean).map(metric => <span className={styles.resultBadge} key={metric.label} aria-label={`${metric.label} : ${metric.value}`}>
        <TrendUpIcon size={15} weight="bold" aria-hidden="true" />
        <span>{metricLabels[metric.label] ?? metric.label}</span><strong>{metric.value}</strong>
      </span>)}
    </div>
  </div>;
}
