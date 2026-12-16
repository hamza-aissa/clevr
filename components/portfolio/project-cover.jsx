import MediaDialog from './media-dialog.jsx';
import VisualDiagram from './visual-diagram.jsx';
import { projectMediaDimensions } from '../../content/project-media-dimensions.js';
import styles from '../../styles/project-visual.module.css';

export default function ProjectCover({ visual, project, compact = false }) {
  if (!visual) return null;
  if (visual.kind === 'reels') return null;
  const compactClass = compact ? styles.gridCover : '';
  const diagram = ['audience', 'scripts', 'coffee', 'system', 'training'].includes(visual.kind);
  if (diagram) return <div className={`${styles.cover} ${compactClass}`}><VisualDiagram visual={visual} /></div>;
  if (visual.kind === 'screens') return (
    <div className={`${styles.cover} ${styles.screenCover} ${compactClass}`}>
      <div className={styles.screenCoverCopy}><span>Nexus / Le Scandinave</span><strong>Le quotidien<br />du salon.<br />Dans la main.</strong><a href="#project-visual-story">Explorer les parcours</a></div>
      <div className={styles.phoneStack}>{visual.slides.filter(slide => slide.media).slice(0, 3).map((slide, index) => <div className={styles.coverPhone} key={slide.label}>
        <img src={slide.media.src} alt={slide.media.alt} width="830" height="1800" loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
      </div>)}</div>
    </div>
  );
  if (visual.kind === 'document') return (
    <div className={`${styles.cover} ${styles.documentCover} ${compactClass}`}>
      <div><span>Le Cercle Ibiza</span><strong>Confiance.<br />Discrétion.<br />Exigence.</strong><p>Le positionnement prend forme.</p></div>
      <figure><img src={visual.frames[0]} alt="Couverture du dossier stratégique Le Cercle Ibiza" width="1000" height="1414" fetchPriority="high" /></figure>
    </div>
  );
  const frames = visual.frames.slice(0, 3);
  return (
    <div className={`${styles.cover} ${styles[visual.kind]} ${compactClass} ${frames.length === 1 ? styles.singleCover : frames.length === 2 ? styles.pairCover : ''}`}>
      <div className={styles.coverComposition}>
        {frames.map((src, index) => {
          const slide = visual.slides.find(item => item.media?.src === src || item.media?.poster === src);
          const item = slide?.media ?? visual.heroMedia;
          return <MediaDialog key={`${src}-${index}`} item={item} triggerClass={styles.coverFrame}
            label={item?.type === 'video' ? `Voir le film : ${slide?.label ?? project.name}` : `Agrandir : ${slide?.title ?? project.name}`}>
            <img src={src} alt={slide?.media?.alt ?? `${project.name} — ${slide?.title ?? ['une scène du film', 'le vêtement en mouvement', 'un moment partagé'][index]}`}
              width={projectMediaDimensions[src]?.width ?? 960} height={projectMediaDimensions[src]?.height ?? 1280}
              loading={index === 0 ? 'eager' : 'lazy'} fetchPriority={index === 0 ? 'high' : undefined} decoding="async" />
            <span className={styles.frameAction}>{item?.type === 'video' ? 'Lire le film' : 'Voir l’image'}</span>
          </MediaDialog>;
        })}
      </div>
    </div>
  );
}
