import SiteHeader from '../../components/layout/site-header.jsx';
import SiteFooter from '../../components/layout/site-footer.jsx';
import PageCta from '../../components/ui/page-cta.jsx';
import ProjectGrid from '../../components/portfolio/project-grid.jsx';
import { getPublishedProjects, getListedProjects } from '../../lib/cms.js';
import styles from '../../styles/work.module.css';

export const metadata = {
  title: 'Projets de contenu vidéo et photo | Clevr Agency',
  description: 'Explorez les projets de Clevr Agency : des contenus vidéo et photo qui donnent à voir le travail des professionnels, leurs produits et leur savoir-faire.'
};

export const dynamic = "force-dynamic";
export default async function WorkPage() {
  const projects = getListedProjects(await getPublishedProjects());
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
          <ProjectGrid projects={projects} />
        </section>
        <PageCta id="work-contact-title" variant="showcase" title="Votre projet a aussi une histoire."
          body="Un lieu, une activité, une offre à faire découvrir. Trouvons ensemble la manière de lui donner forme."
          action="Présenter mon projet" secondary={{ href: '/#services', label: 'Voir les accompagnements' }}
          image={{ src: '/content/portfolio/landalucci/case-study/qamraya-moment.jpg', alt: 'Un moment du film Qamraya pour Landalucci', position: 'center 30%' }} />
        <SiteFooter variant="work" />
      </main>
    </>
  );
}
