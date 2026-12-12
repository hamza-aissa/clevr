import ProjectMedia from './project-media.jsx';
import styles from '../../styles/project-detail.module.css';

export default function ProjectSection({ section }) {
  return (
    <section className={section.type === 'result' ? styles.result : styles.deliverables}>
      <h2>{section.heading}</h2>
      {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      {section.type === 'deliverables' && (
        <>
          <div className={styles.mediaGrid}>
            {section.items.map(item => <ProjectMedia item={item} key={item.src} />)}
          </div>
          {section.more && (
            <details className={styles.more}>
              <summary>{section.more.label}</summary>
              <div className={styles.mediaGrid}>
                {section.more.items.map(item => <ProjectMedia item={item} key={item.src} />)}
              </div>
            </details>
          )}
        </>
      )}
    </section>
  );
}
