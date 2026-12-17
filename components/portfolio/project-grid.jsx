import ProjectCardMotion from './project-card-motion.jsx';
import styles from '../../styles/work.module.css';

export default function ProjectGrid({ projects }) {
  return (
    <>
    {/* Cards start hidden for their entrance animation: keep them visible without JavaScript. */}
    <noscript><style>{'[data-card-motion]{opacity:1!important;transform:none!important}[data-card-reveal]{clip-path:none!important}[data-card-artwork]{transform:none!important}'}</style></noscript>
    <ul className={styles.grid}>
      {projects.map((project, index) => {
        const slug = project.slug;
        const { listing } = project;
        const year = project.tags?.[1]?.match(/\b(?:19|20)\d{2}\b/)?.[0];

        return (
          <ProjectCardMotion key={slug} href={`/work/${slug}`} image={
                <img src={listing.cover || "/content/covers/fonds/clair.svg"} alt={listing.brand.logo?.alt || listing.name} width="720" height="405"
                  loading={index < 2 ? 'eager' : 'lazy'} decoding="async" />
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
      <ProjectCardMotion href="/contact" cta>
        <span className={styles.ctaIcon} aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg>
        </span>
        <h2>Envie d’être notre prochain projet ?</h2>
        <p>Parlons de votre projet <span aria-hidden="true">→</span></p>
      </ProjectCardMotion>
    </ul>
    </>
  );
}
