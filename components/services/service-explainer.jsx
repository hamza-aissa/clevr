'use client';

import { useEffect, useId, useRef, useState, useSyncExternalStore } from 'react';
import { motion, useInView } from 'motion/react';
import { AlignLeft, Aperture, AudioLines, Building2, CalendarDays, Camera, Captions, CircleCheck, Clapperboard, ClipboardList, Eye, FileText, Film, Focus, GraduationCap, Lightbulb, MessageSquare, Network, Pause, Play, Quote, Scissors, SlidersHorizontal, Target, Users } from 'lucide-react';
import styles from './service-explainer.module.css';

const stepIcons = {
  strategie: [Users, MessageSquare, Target],
  'scripts-scenarios': [Quote, AlignLeft, Clapperboard],
  tournage: [Clapperboard, Focus, Camera],
  montage: [Scissors, Film, Captions],
  publication: [ClipboardList, CalendarDays, CircleCheck],
  'suivi-optimisation': [Eye, Lightbulb, SlidersHorizontal],
};

function subscribeMotionPreference(listener) {
  const query = window.matchMedia('(prefers-reduced-motion: reduce)');
  query.addEventListener('change', listener);
  return () => query.removeEventListener('change', listener);
}
const motionPreference = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const serverMotionPreference = () => false;

export default function ServiceExplainer({ serviceId, detail }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [revision, setRevision] = useState(0);
  const [visible, setVisible] = useState(true);
  const section = useRef(null);
  const inView = useInView(section, { amount: .15 });
  const reduced = useSyncExternalStore(subscribeMotionPreference, motionPreference, serverMotionPreference);
  const id = useId();
  const running = playing && inView && visible && !reduced;
  const step = detail.process[active];
  const example = exampleDescriptions[serviceId][active];
  const icons = stepIcons[serviceId];
  const CurrentIcon = icons[active];

  useEffect(() => {
    const update = () => setVisible(!document.hidden);
    update();
    document.addEventListener('visibilitychange', update);
    return () => document.removeEventListener('visibilitychange', update);
  }, []);
  useEffect(() => { if (reduced) setPlaying(false); }, [reduced]);
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => {
      if (active === detail.process.length - 1) setPlaying(false);
      else setActive(value => value + 1);
    }, 2800);
    return () => window.clearTimeout(timer);
  }, [running, active, revision, detail.process.length]);

  function selectStep(index) {
    setPlaying(false);
    setActive(index);
    setRevision(value => value + 1);
  }
  function togglePlayback() {
    if (playing) { setPlaying(false); return; }
    if (active === detail.process.length - 1) setActive(0);
    setRevision(value => value + 1);
    setPlaying(true);
  }

  return <section ref={section} className={styles.section} aria-labelledby={`${id}-title`}>
    <div className={styles.wrap}>
      <div className={styles.heading}><h2 id={`${id}-title`}>{detail.demoTitle}</h2><p>{reduced ? 'Choisissez une étape pour découvrir comment le travail prend forme.' : 'Choisissez une étape ou lancez la démonstration pour voir le travail prendre forme.'}</p></div>
      <div className={styles.canvas}>
        <div className={styles.toolbar}>
          <span className={styles.currentStep}><CurrentIcon size={19} strokeWidth={1.8} aria-hidden="true" />Étape {active + 1} sur {detail.process.length}</span>
          {!reduced && <motion.button type="button" onClick={togglePlayback} aria-controls={`${id}-example`} aria-pressed={playing} whileHover={{ scale: 1.025 }} whileTap={{ scale: .97 }}>
            {playing ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
            {playing ? 'Pause' : active === detail.process.length - 1 ? 'Rejouer' : 'Lire la démonstration'}
          </motion.button>}
        </div>
        <div className={styles.playbackRail} aria-hidden="true"><motion.div key={`${active}-${revision}`} initial={{ scaleX: 0 }} animate={{ scaleX: running ? 1 : 0 }} transition={{ duration: running ? 2.8 : 0, ease: 'linear' }} /></div>
        <div className={styles.art} aria-hidden="true">
          <Demonstration serviceId={serviceId} active={active} reduced={reduced} image={detail.proof.image} running={running} revision={revision} />
        </div>
        <div className={styles.caption} id={`${id}-example`} aria-live="polite" aria-atomic="true"><span className={styles.captionIcon}><CurrentIcon size={24} strokeWidth={1.7} aria-hidden="true" />{step.title}</span><p>{step.body}<span className="sr-only"> {example}</span></p></div>
      </div>
      <ol className={styles.steps} aria-label="Étapes de la méthode">
        {detail.process.map((item, index) => {
          const Icon = icons[index];
          return <li key={item.title}><motion.button type="button" aria-pressed={active === index} aria-controls={`${id}-example`} onClick={() => selectStep(index)}
            whileHover={reduced ? undefined : { y: -3 }} whileTap={reduced ? undefined : { scale: .985 }} transition={{ type: 'spring', stiffness: 380, damping: 28 }}>
            <motion.span className={styles.stepIcon} aria-hidden="true" animate={{ backgroundColor: active === index ? '#ffffff' : '#174c38', color: active === index ? '#174c38' : '#ffffff', scale: active === index && !reduced ? 1.06 : 1 }} transition={{ duration: reduced ? 0 : .25 }}><Icon size={23} strokeWidth={1.7} /></motion.span>
            <span><strong>{item.title}</strong><span>{item.body}</span></span>
          </motion.button></li>;
        })}
      </ol>
      <p className={styles.note}>{detail.demoNote}</p>
    </div>
  </section>;
}

const exampleDescriptions = {
  strategie: [
    'Archigora met en relation étudiants et agences : trouver des missions pour les uns, trouver des compétences pour les autres.',
    'Le message côté étudiant porte sur une expérience à mettre en pratique ; côté agence, sur un renfort pour une mission ciblée.',
    'Deux entrées éditoriales sont proposées : un contenu côté étudiant et un contenu côté agence.',
  ],
  'scripts-scenarios': [
    'Dans cet exemple, l’accroche part d’une question que le public se pose.',
    'Le récit explique ensuite l’idée à travers une situation concrète.',
    'La scène précise enfin ce que l’on voit et ce qui est dit : image et prise de parole.',
  ],
  tournage: [
    'Une image du film Qamraya illustre l’intention : un vêtement porté dans son univers.',
    'Le cadre, la lumière et le son servent cette intention visuelle.',
    'Les gestes et le mouvement donnent vie à la scène.',
  ],
  montage: [
    'La séquence illustrative présente une sélection de quatre extraits.',
    'Les durées des extraits sont réorganisées et une piste son accompagne la séquence.',
    'L’exemple ajoute les sous-titres et le format de diffusion pour adapter la lecture.',
  ],
  publication: [
    'Exemple illustratif : le reel Présenter Ishri et son texte d’accompagnement sont à préparer, avec une version à valider.',
    'Le même exemple passe à l’étape Planifié, avec un canal et une date convenus.',
    'Le même exemple passe à l’étape Publié : le contenu est mis en ligne.',
  ],
  'suivi-optimisation': [
    'Exemple illustratif : une question revient dans les commentaires. Le public demande à qui s’adresse l’offre.',
    'L’hypothèse de cet exemple est que le public visé manque de visibilité. La décision proposée est de clarifier le début du prochain contenu.',
    'L’ajustement proposé dans cet exemple consiste à présenter le public dès l’ouverture, puis à observer les réactions suivantes.',
  ],
};

function Demonstration({ serviceId, active, reduced, image, running, revision }) {
  const instanceId = useId();
  const transition = reduced ? { duration: 0 } : { type: 'spring', stiffness: 230, damping: 25, mass: .8 };
  if (serviceId === 'strategie') return <div className={styles.strategy}>
    <div className={styles.offer}><Network size={28} strokeWidth={1.6} />Archigora<span>Des micro-missions en architecture</span></div>
    <motion.div className={styles.connector} animate={{ scaleY: active >= 1 ? 1 : .35, opacity: active >= 1 ? 1 : .35 }} transition={transition} />
    <div className={styles.audiences}>{['Étudiants', 'Agences'].map((name, index) => <motion.div key={name} initial={false} animate={{ y: active === 0 ? 0 : -4, backgroundColor: active > 0 ? '#e4efe7' : '#ffffff' }} transition={transition}>
      <motion.div className={styles.audienceIcon} key={`${active}-${revision}`} initial={reduced ? false : { scale: .8, rotate: -8 }} animate={{ scale: 1, rotate: 0 }} transition={transition}>{index === 0 ? <GraduationCap size={34} strokeWidth={1.6} /> : <Building2 size={34} strokeWidth={1.6} />}</motion.div><strong>{name}</strong><p>{active === 0 ? ['Trouver des missions', 'Trouver des compétences'][index] : ['Une expérience à mettre en pratique', 'Un renfort sur une mission ciblée'][index]}</p>
      <motion.span animate={{ opacity: active === 2 ? 1 : .7, y: active === 2 ? 0 : 5 }} transition={transition}>{['Un contenu côté étudiant', 'Un contenu côté agence'][index]}</motion.span>
    </motion.div>)}</div>
  </div>;

  if (serviceId === 'scripts-scenarios') return <div className={styles.script}>
    <div className={styles.scriptHeading}><FileText size={25} strokeWidth={1.7} />Une idée à transmettre<span>Exemple de méthode</span></div>
    {[
      ['L’accroche', 'Partir d’une question que le public se pose.'],
      ['Le récit', 'Expliquer l’idée à travers une situation concrète.'],
      ['La scène', 'Prévoir ce que l’on voit et ce qui est dit.'],
    ].map(([title, text], index) => <motion.div className={styles.scriptLine} key={title} animate={{ opacity: index <= active ? 1 : .55, x: index === active ? 0 : 8 }} transition={transition}><span>{index === 0 ? <Quote size={19} /> : index === 1 ? <AlignLeft size={19} /> : <Clapperboard size={19} />}{title}</span><p>{text}</p><motion.div className={styles.scriptAnnotation} animate={{ color: index === active ? "#174c38" : "#68695f" }} transition={{ duration: .2 }}>{index === 2 ? 'Image + prise de parole' : index === 1 ? 'Développement du message' : 'Point d’entrée dans le sujet'}<motion.i className={styles.scriptUnderline} initial={false} animate={{ scaleX: index <= active ? 1 : 0 }} transition={{ duration: reduced ? 0 : .45, delay: reduced ? 0 : index * .06 }} /></motion.div></motion.div>)}
  </div>;

  if (serviceId === 'tournage') return <div className={styles.filming}>
    <motion.img src={image} alt="" width="1080" height="1350" loading="lazy" decoding="async" initial={false} animate={{ scale: reduced ? 1 : [1.04,1.12,1][active] }} transition={reduced ? { duration: 0 } : { duration: .8, ease: [.16,1,.3,1] }} />
    <motion.div className={styles.viewfinder} animate={{ scale: active === 0 ? .76 : active === 1 ? .9 : 1, opacity: active === 2 ? .4 : 1 }} transition={transition}><span><Camera size={17} />Qamraya</span><span><motion.i animate={{ rotate: reduced ? 0 : active * 45 }} transition={transition}><Aperture size={17} /></motion.i>{['Intention de scène', 'Cadre · lumière · son', 'Gestes · mouvement'][active]}</span></motion.div>
    <motion.div className={styles.sceneNote} key={`${active}-${revision}`} initial={reduced ? false : { opacity: .5, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={transition}><Clapperboard size={19} />{['Un vêtement porté dans son univers.', 'Composer une image au service de cette intention.', 'Donner vie à la scène par le mouvement.'][active]}</motion.div>
  </div>;

  if (serviceId === 'montage') return <div className={styles.editing}>
    <div className={styles.editingPreview}><img src={image} alt="" width="1080" height="1350" loading="lazy" decoding="async" /><motion.span initial={false} animate={{ opacity: active === 2 ? 1 : 0 }} transition={transition}>Préserver le sens.<br />Adapter la lecture.</motion.span></div>
    <div className={styles.timeline}><p>{['Sélection des passages', 'Construction du rythme', 'Finitions et versions'][active]}</p><div className={styles.clips}><motion.i key={running ? `${active}-${revision}` : "manual"} className={styles.playhead} initial={running && !reduced ? { x: "0%" } : false} animate={{ x: running && !reduced ? ["0%","94%"] : ["6%","48%","94%"][active] }} transition={running && !reduced ? { duration: 2.8, ease: "linear" } : transition}><span /></motion.i>{[0,1,2,3].map(index => <motion.div key={index} layout={!reduced} data-active={index === active} style={{ flexGrow: active === 0 ? 1 : [1.4,.6,1,.8][index] }} transition={transition}><span><Film size={16} />Extrait {index + 1}</span></motion.div>)}</div><motion.div className={styles.audio} animate={{ opacity: active > 0 ? 1 : .3, scaleX: active > 0 ? 1 : .75 }} transition={transition}><AudioLines size={18} /><span>Son</span><div className={styles.waveform}>{[.4,.7,1,.55,.8,.35,.9,.6,1,.5,.75,.4].map((height,index) => <motion.i key={index} style={{ height: `${height * 24}px` }} animate={{ scaleY: running && active > 0 && !reduced ? [.4,1,.6] : active > 0 ? 1 : .3 }} transition={running && active > 0 && !reduced ? { duration: .55, repeat: Infinity, repeatType: "mirror", delay: index * .035 } : { duration: reduced ? 0 : .2 }} />)}</div></motion.div><motion.div className={styles.subtitles} animate={{ opacity: active === 2 ? 1 : .25 }} transition={transition}><Captions size={18} />Sous-titres · format de diffusion</motion.div></div>
  </div>;

  if (serviceId === 'publication') return <div className={styles.planning}>
    <div className={styles.planningTitle}><CalendarDays size={25} />Une publication, du sujet à la mise en ligne.</div>
    <div className={styles.columns}>{['À préparer','Planifié','Publié'].map((title,index) => <div className={styles.column} data-active={active === index} key={title}><span>{index === 0 ? <ClipboardList size={17} /> : index === 1 ? <CalendarDays size={17} /> : <CircleCheck size={17} />}{title}</span>{active === index && <motion.div className={styles.post} layoutId={`${instanceId}-publication-example`} transition={transition}><img src={image} alt="" width="1080" height="1350" loading="lazy" decoding="async" /><strong>Présenter Ishri</strong><p>Reel · texte d’accompagnement</p><span><motion.i key={`${active}-${revision}`} initial={reduced ? false : { scale: .65 }} animate={{ scale: 1 }} transition={transition}>{active === 2 ? <CircleCheck size={16} /> : active === 1 ? <CalendarDays size={16} /> : <ClipboardList size={16} />}</motion.i>{['Version à valider','Canal et date convenus','Contenu mis en ligne'][active]}</span></motion.div>}</div>)}</div>
  </div>;

  return <div className={styles.followup}>
    <div className={styles.cycle}><svg viewBox="0 0 240 240" fill="none"><circle cx="120" cy="120" r="98" stroke="#e4efe7" strokeWidth="3" /><motion.circle cx="120" cy="120" r="98" stroke="#174c38" strokeWidth="4" strokeLinecap="round" initial={false} animate={{ pathLength: (active + 1) / 3 }} transition={transition} transform="rotate(-90 120 120)" /></svg><motion.div key={`${active}-${revision}`} initial={reduced ? false : { opacity: .65, scale: .9 }} animate={{ opacity: 1, scale: 1 }} transition={transition}><i className={styles.cycleIcon}>{active === 0 ? <Eye size={32} strokeWidth={1.6} /> : active === 1 ? <Lightbulb size={32} strokeWidth={1.6} /> : <SlidersHorizontal size={32} strokeWidth={1.6} />}</i><strong>{['Observer','Décider','Ajuster'][active]}</strong><span>Puis suivre les retours</span></motion.div></div>
    <div className={styles.observation}><span>Exemple illustratif</span><motion.h3 key={`${active}-${revision}`} initial={reduced ? false : { opacity: .65, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={transition}>{['Une question revient dans les commentaires.', 'Clarifier le début du prochain contenu.', 'Tester une accroche plus explicite.'][active]}</motion.h3><p>{['Le public demande à qui s’adresse l’offre.', 'L’hypothèse : le public visé n’est pas assez visible.', 'Présenter le public dès l’ouverture, puis observer les réactions.'][active]}</p></div>
  </div>;
}
