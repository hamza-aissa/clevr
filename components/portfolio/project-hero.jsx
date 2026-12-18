import BrandPanel from './brand-panel.jsx';
import MediaTile from './media-tile.jsx';
import { projectMediaDimensions } from '../../content/project-media-dimensions.js';
import styles from '../../styles/project-detail.module.css';

export default function ProjectHero({ project, item }) {
  if (!item) return <div data-case-visual><BrandPanel brand={project.brand} className={`brand-panel ${styles.heroFallback}`} /></div>;
  const source = item.type === 'video' ? item.poster : item.src;
  const dimensions = projectMediaDimensions[source] ?? {};
  const landscape = dimensions.width > dimensions.height * 1.2;
  const document = item.type === 'image' && (/nexus|dossier/.test(item.src));

  return (
    <div className={`${styles.heroMedia} ${landscape ? styles.heroLandscape : ''} ${document ? styles.heroDocument : ''}`} data-case-visual>
      <MediaTile priority showName={false} showLink={false} sizes="(max-width: 900px) 88vw, 560px"
        item={{ ...item, ...dimensions, project: project.name, alt: item.type === 'video' ? `Une image du film ${project.name}` : item.alt ?? item.caption }} />
    </div>
  );
}
