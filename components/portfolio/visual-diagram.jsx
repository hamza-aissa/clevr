import styles from '../../styles/project-visual.module.css';

function Connector({ className = '' }) {
  return <svg className={className} aria-hidden="true" width="40" height="24" viewBox="0 0 40 24" fill="none"><path d="M1 12h36" stroke="currentColor" strokeWidth="1.5" /></svg>;
}

export default function VisualDiagram({ visual, slide, compact = false }) {
  const kind = visual.kind;
  if (slide) return (
    <div className={`${styles.diagram} ${styles.focusDiagram}`}>
      <span className={styles.diagramContext}>{kind === 'scripts' ? 'Angle de contenu préparé' : kind === 'system' ? 'Organisation du système' : 'Lecture de la stratégie'}</span>
      <div className={styles.wordFlow}>
        {slide.words?.map((word, index) => <div className={styles.wordStep} key={word}>
          {index > 0 && <Connector />}
          <strong>{word}</strong>
        </div>)}
      </div>
      <span className={styles.diagramFoot}>{kind === 'scripts' ? 'Scénarios préparés · production à venir' : kind === 'training' ? 'Programme envisagé · formations en préparation' : 'De l’intention à sa traduction concrète'}</span>
    </div>
  );
  if (kind === 'audience') return (
    <div className={`${styles.diagram} ${styles.audience}`}>
      <span className={styles.diagramContext}>Le fonctionnement à rendre lisible</span>
      <div className={styles.audienceMap}>
        <div><svg aria-hidden="true" viewBox="0 0 80 80" fill="none"><path d="m8 27 32-15 32 15-32 15L8 27Zm13 8v19c12 13 26 13 38 0V35M72 27v28" stroke="currentColor" strokeWidth="2" /></svg><strong>Étudiants</strong><span>En architecture, préqualifiés</span></div>
        <div className={styles.audienceLink}><span>Archigora</span><div className={styles.connection}><Connector /><Connector /></div><small>Micro-missions rémunérées</small></div>
        <div><svg aria-hidden="true" viewBox="0 0 80 80" fill="none"><path d="M15 68V15h50v53M7 68h66M27 27h7m12 0h7M27 40h7m12 0h7M33 68V53h14v15" stroke="currentColor" strokeWidth="2" /></svg><strong>Agences</strong><span>Des missions à confier</span></div>
      </div>
      <span className={styles.diagramFoot}>Deux points de vue pour écrire les contenus</span>
    </div>
  );
  if (kind === 'scripts') return (
    <div className={`${styles.diagram} ${styles.scriptBoard}`}>
      <div className={styles.diagramTop}><span>Electroshop</span><span>4 angles de reels</span></div>
      <div className={styles.scriptSheets}>{visual.slides.map((item, index) => <div className={styles.scriptSheet} key={item.label}>
        <span>Intention de contenu</span><strong>{item.label}</strong><p>{item.words[1]}</p>
        <svg aria-hidden="true" viewBox="0 0 100 36" fill="none"><path d={['M2 18h30m10 0h20m10 0h26', 'M2 30 23 12l20 10L65 3l32 14', 'M5 5q15 45 45 0 30 45 45 0', 'M5 18h75m-15-12 15 12-15 12'][index]} stroke="currentColor" strokeWidth="2" /></svg>
      </div>)}</div>
      <span className={styles.diagramFoot}>Le conseil au centre. Les appels et les visites comme objectif.</span>
    </div>
  );
  if (kind === 'coffee') return (
    <div className={`${styles.diagram} ${styles.coffee}`}>
      <span className={styles.diagramContext}>Deux contextes éditoriaux</span>
      <div className={styles.coffeeMap}><span>Au<br />showroom</span><svg aria-hidden="true" viewBox="0 0 200 200" fill="none"><path d="M46 84h98v34a49 49 0 0 1-98 0V84Zm98 8h15a21 21 0 0 1 0 42h-17M34 173h124M74 65c-15-19 15-24 0-43m25 43c-15-19 15-24 0-43m25 43c-15-19 15-24 0-43" stroke="currentColor" strokeWidth="2" /></svg><span>À la<br />maison</span></div>
      <span className={styles.diagramFoot}>La découverte de l’offre et les usages du quotidien</span>
    </div>
  );
  const steps = kind === 'system' ? [['Saisir', 'Services & dépenses'], ['Réunir', 'Fichier maître'], ['Comprendre', 'Tableau de bord']] : [['Construire', 'Une stratégie médiatique'], ['Appliquer', 'Un plan de communication'], ['Ajuster', 'Un suivi ou un audit']];
  return (
    <div className={`${styles.diagram} ${styles.processDiagram}${compact ? ` ${styles.compact}` : ''}`}>
      <span className={styles.diagramContext}>{kind === 'system' ? 'Le fonctionnement du salon, structuré' : 'La transmission pensée pour la pratique'}</span>
      <div className={styles.processMap}>{steps.map(([title, detail], index) => <div key={title}>
        <span className={styles.processSymbol} aria-hidden="true">{index === 0 ? '＋' : index === 1 ? '⊞' : '◎'}</span>
        <strong>{title}</strong><span>{detail}</span>{index < steps.length - 1 && <Connector className={styles.processArrow} />}
      </div>)}</div>
      <span className={styles.diagramFoot}>{kind === 'system' ? 'Google Sheets · Apps Script · Looker Studio' : 'Partenariat signé · formations en préparation'}</span>
    </div>
  );
}
