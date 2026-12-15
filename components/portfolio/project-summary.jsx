import Link from 'next/link';
import styles from '../../styles/project-detail.module.css';
import CaseOpening from './case-opening.jsx';
import ProjectResults from './project-results.jsx';
import ProjectHero from './project-hero.jsx';

export default function ProjectSummary({ project, story }) {
  return (
    <header className={styles.summary}>
      <Link className={styles.back} href="/work">Retour aux projets</Link>
      <CaseOpening>
        <div>
          <div className={styles.titleGroup} data-case-title>
            <span className={styles.clientMark} style={{ background: project.brand.background }} aria-hidden="true">
              {project.brand.logo ? <img src={(project.brand.mark ?? project.brand.logo).src} alt="" width="64" height="64" decoding="async" /> :
                <span>{project.brand.placeholder.monogram}</span>}
            </span>
            <h1>{project.name}</h1>
          </div>
          <p className={styles.headline} data-case-copy>{project.headline}</p>
          <p className={styles.heroDescription} data-case-copy>{story.intro}</p>
          <Link className={styles.heroInquiry} href={story.inquiryHref} data-case-copy>Parlons de votre projet</Link>
        </div>
        <ProjectHero project={project} item={project.slug === 'landalucci' && story.hero
          ? { ...story.hero, poster: story.visual.frames[0] ?? story.hero.poster }
          : story.hero} />
      </CaseOpening>
      <ProjectResults project={project} results={story.results} />
    </header>
  );
}
