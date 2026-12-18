import SiteHeader from '../../components/layout/site-header.jsx';
import SiteFooter from '../../components/layout/site-footer.jsx';
import PageCta from '../../components/ui/page-cta.jsx';
import ProjectGrid from '../../components/portfolio/project-grid.jsx';
import { getPublishedProjects, getListedProjects } from '../../lib/cms.js';
import styles from '../../styles/work.module.css';

export const metadata = {
  title: 'Projets de contenu vidéo et photo | Clevr Agency',
  description: 'Reels, films de marque et photos réalisés par Clevr Agency pour ses clients, à La Marsa et dans toute la Tunisie.'
};

export const dynamic = "force-dynamic";
export default async function WorkPage() {
  const projects = getListedProjects(await getPublishedProjects());
  return (
    <>
      <SiteHeader />
      <main id="main-content" className={`page-frame ${styles.page}`} data-page="work">
        <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="work-title">
          <p>Reels, films et photos pour nos clients</p>
          <h1 id="work-title" aria-label="Nos réalisations.">
            <span className={styles.titleWord} aria-hidden="true"><span>Nos</span></span>{' '}
            <span className={styles.titleWord} aria-hidden="true"><span>réalisations.</span></span>
          </h1>
        </section>
        <section className={`${styles.wrap} ${styles.index}`} aria-labelledby="work-title">
          <ProjectGrid projects={projects} />
        </section>
        <PageCta id="work-contact-title" variant="showcase" title="Votre projet est le prochain."
          body="Devis gratuit, réponse en moins de 24 h."
          action="Demander un devis gratuit" secondary={{ href: '/#services', label: 'Nos services' }}
          image={{ src: '/content/portfolio/landalucci/case-study/qamraya-moment.jpg', alt: 'Un moment du film Qamraya pour Landalucci', position: 'center 30%' }} />
        <SiteFooter variant="work" />
      </main>
    </>
  );
}
