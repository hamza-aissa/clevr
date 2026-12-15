import ProjectCover from './project-cover.jsx';
import ProjectMediaCarousel from './project-media-carousel.jsx';
import styles from '../../styles/project-detail.module.css';

export default function ProjectEvidence({ sections, status, visual, project, results }) {
  const seen = new Set();
  const items = sections.flatMap(section => [...section.items, ...(section.more?.items ?? [])]
    .map(item => ({ ...item, heading: section.heading, description: section.paragraphs.join(' ') })))
    .filter(item => { if (seen.has(item.src)) return false; seen.add(item.src); return true; });
  for (const src of visual?.frames ?? []) {
    if (!seen.has(src) && !items.some(item => item.poster === src)) {
      items.push({ type: 'image', src, alt: visual.word, caption: visual.word });
      seen.add(src);
    }
  }
  return (
    <section className={`${styles.evidence} ${styles.chapter} ${styles.mediaSection}`} aria-labelledby="project-evidence-title">
      <div className={styles.evidenceHeading}>
        <h2 id="project-evidence-title">Les supports du projet.</h2>
      </div>
      {items.length ? <ProjectMediaCarousel items={items} name={project.name}
        tagline={visual?.word ?? project.headline} results={results} /> : <>
        <ProjectCover visual={visual} project={project} compact />
        <div className={styles.evidenceStatus}><span>{status}</span>
          <p>Les éléments visuels présentés dans ce cas d’étude montrent le travail documenté à cette étape du projet.</p>
        </div>
      </>}
    </section>
  );
}
