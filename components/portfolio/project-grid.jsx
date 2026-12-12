import BrandPanel from './brand-panel.jsx';
import ProjectCardMotion from './project-card-motion.jsx';
import { getProject } from '../../lib/projects.js';
import styles from '../../styles/work.module.css';

export default function ProjectGrid({ slugs }) {
  return (
    <ul className={styles.grid}>
      {slugs.map((slug, index) => {
        const project = getProject(slug);
        const { listing } = project;
        const preview = project.sections?.flatMap(section => section.items ?? [])
          .find(item => item.poster || item.type === 'image');
        const image = preview?.poster ?? preview?.src;
        const year = project.tags?.[1]?.match(/\b(?:19|20)\d{2}\b/)?.[0];

        return (
          <ProjectCardMotion key={slug} href={`/work/${slug}`} index={index} image={
                image ? (
                  <img src={image} alt={`Aperçu du projet ${listing.name}`} width="720" height="405"
                    loading={index < 2 ? 'eager' : 'lazy'} decoding="async"
                    style={{ objectPosition: slug === 'marwen-riahi' ? 'center 50%' : 'center 35%' }} />
                ) : (
                  <BrandPanel brand={listing.brand} className={`brand-panel ${styles.media}`} />
                )
              }>
              <div className={styles.caption}>
                <div>
                  <h2>{listing.name}</h2>
                  <p className={styles.description}>{listing.description}</p>
                  <p className={styles.status}>{listing.status}</p>
                </div>
                {year && <span className={styles.year}>{year}</span>}
              </div>
          </ProjectCardMotion>
        );
      })}
      <ProjectCardMotion href="/contact" index={slugs.length} cta>
        <span className={styles.ctaIcon} aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
        </span>
        <h2>Envie d’être notre prochain projet ?</h2>
        <p>Parlons de votre projet <span aria-hidden="true">→</span></p>
      </ProjectCardMotion>
    </ul>
  );
}
