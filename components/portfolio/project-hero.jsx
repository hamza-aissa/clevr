import BrandPanel from './brand-panel.jsx';
import MediaDialog from './media-dialog.jsx';
import { projectMediaDimensions } from '../../content/project-media-dimensions.js';
import styles from '../../styles/project-detail.module.css';

export default function ProjectHero({ project, item }) {
  if (!item) return <div data-case-visual><BrandPanel brand={project.brand} className={`brand-panel ${styles.heroFallback}`} /></div>;
  const source = item.type === 'video' ? item.poster : item.src;
  const dimensions = projectMediaDimensions[source] ?? {};
  const landscape = dimensions.width > dimensions.height * 1.2;
  const document = item.type === 'image' && (/nexus|dossier/.test(item.src));
  const label = item.type === 'video' ? `Lire le film : ${item.label ?? project.name}` : `Agrandir : ${item.caption ?? project.name}`;

  return (
    <div className={`${styles.heroMedia} ${landscape ? styles.heroLandscape : ''} ${document ? styles.heroDocument : ''}`} data-case-visual>
      <MediaDialog item={{ ...item, ...dimensions }} triggerClass={styles.heroButton} label={label}>
        <img src={source} alt={item.type === 'video' ? `Une image du film ${project.name}` : item.alt ?? item.caption}
          width={dimensions.width} height={dimensions.height} loading="eager" fetchPriority="high" decoding="async" />
        <span className={styles.heroPlay} aria-hidden="true">
          {item.type === 'video' ? <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="m8 5 11 7-11 7Z" /></svg> :
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" /></svg>}
          {item.type === 'video' ? 'Voir le film' : 'Agrandir'}
        </span>
      </MediaDialog>
    </div>
  );
}
