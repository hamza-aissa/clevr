import Link from 'next/link';
import styles from '../../styles/project-detail.module.css';

const tagLabels = ['Statut', 'Période', 'Intervention'];

export default function ProjectSummary({ project }) {
  return (
    <header className={styles.summary}>
      <Link className={styles.back} href="/work">Retour aux projets</Link>
      <div className={styles.intro}>
        <div>
          <h1>{project.name}</h1>
          <p className={styles.headline}>{project.headline}</p>
        </div>
        <div className={styles.overview}>
          <p>{project.summary}</p>
          <Link className="home-button" href="/contact">Parlons de votre projet</Link>
        </div>
      </div>
      <dl className={styles.metadata}>
        {project.tags.map((tag, index) => (
          <div key={tag}><dt>{tagLabels[index] ?? 'Le projet'}</dt><dd>{tag}</dd></div>
        ))}
      </dl>
    </header>
  );
}
