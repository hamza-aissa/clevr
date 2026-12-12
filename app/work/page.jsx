import SiteHeader from '../../components/layout/site-header.jsx';
import SiteFooter from '../../components/layout/site-footer.jsx';
import ProjectGrid from '../../components/portfolio/project-grid.jsx';
import { projectGroups } from '../../lib/projects.js';
import styles from '../../styles/work.module.css';

export const metadata = {
  title: 'Projets de contenu vidéo et photo | Clevr Agency',
  description: 'Explorez les projets de Clevr Agency : des contenus vidéo et photo qui donnent à voir le travail des professionnels, leurs produits et leur savoir-faire.'
};

export default function WorkPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className={`page-frame ${styles.page}`} data-page="work">
        <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="work-title">
          <p>Nos dernières réalisations</p>
          <h1 id="work-title" aria-label="Nos projets.">
            <span className={styles.titleWord} aria-hidden="true"><span>Nos</span></span>{' '}
            <span className={styles.titleWord} aria-hidden="true"><span>projets.</span></span>
          </h1>
        </section>
        <section className={`${styles.wrap} ${styles.index}`} aria-labelledby="work-title">
          <ProjectGrid slugs={projectGroups.flatMap(group => group.slugs)} />
        </section>
        <section className={styles.contact} aria-labelledby="work-contact-title">
          <div className={`${styles.wrap} ${styles.contactInner}`}>
            <h2 id="work-contact-title">Construisons la suite.</h2>
            <div>
              <p>Votre projet peut être le prochain.</p>
              <a className="home-button" href="/contact">Nous écrire</a>
            </div>
          </div>
        </section>
        <SiteFooter variant="work" />
      </main>
    </>
  );
}
