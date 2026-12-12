import Link from 'next/link';
import styles from '../../styles/project-detail.module.css';

export default function NextProject({ nextProject }) {
  return (
    <section className={styles.next} aria-labelledby="next-project-title">
      <div className={styles.wrap}>
        <p id="next-project-title">Projet suivant</p>
        <Link className={styles.nextLink} href={nextProject.href}>
          <h2>{nextProject.name}</h2><span>Découvrir le projet <span aria-hidden="true">↗</span></span>
        </Link>
        <Link className={styles.allProjects} href="/work">Tous les projets</Link>
      </div>
    </section>
  );
}
