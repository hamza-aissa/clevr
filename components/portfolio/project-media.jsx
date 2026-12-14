import styles from '../../styles/project-detail.module.css';
import MediaDialog from './media-dialog.jsx';
import { projectMediaDimensions } from '../../content/project-media-dimensions.js';
import ProjectVideo from './project-video.jsx';

export default function ProjectMedia({ item }) {
  const dimensions = projectMediaDimensions[item.src] ?? { width: item.width, height: item.height };
  return (
    <figure className={`${styles.media}${item.type === 'video' ? ` ${styles.video}` : ''}`}>
      {item.type === 'video' ? (
        <ProjectVideo item={item} />
      ) : (
        <MediaDialog item={{ ...item, ...dimensions }} triggerClass={styles.imageButton} label={`Agrandir : ${item.caption ?? item.alt}`}>
          <img alt={item.alt ?? item.caption} width={dimensions.width} height={dimensions.height} decoding={item.decoding ?? 'async'} loading={item.loading ?? 'lazy'} src={item.src} />
          <span className={styles.expandIcon} aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" /></svg></span>
        </MediaDialog>
      )}
      {(item.caption || (item.type !== 'video' && item.download)) && <figcaption>
        {item.caption}
        {item.type !== 'video' && item.download && <a download href={item.download.href}>{item.download.label}</a>}
      </figcaption>}
    </figure>
  );
}
