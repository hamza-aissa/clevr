import SiteHeader from '../../components/layout/site-header.jsx';
import SiteFooter from '../../components/layout/site-footer.jsx';
import PageCta from '../../components/ui/page-cta.jsx';
import PortfolioBrowser from '../../components/portfolio/portfolio-browser.jsx';
import { featuredCases } from '../../content/featured-cases.js';
import { getPublishedProjects, getListedProjects } from '../../lib/cms.js';
import { getPortfolio } from '../../lib/portfolio.js';
import styles from '../../styles/work.module.css';

export const metadata = {
  title: 'Nos réalisations : vidéos, photos et sites | Clevr Agency',
  description: 'Reels, shootings photo, sites et études de cas : le travail de Clevr Agency pour les startups, les cafés, l’immobilier, la mode et les commerces en Tunisie.'
};

export const dynamic = "force-dynamic";
export default async function WorkPage({ searchParams }) {
  const { filtre } = await searchParams;
  const projects = getListedProjects(await getPublishedProjects());
  const cases = Object.entries(featuredCases).flatMap(([slug, study]) => {
    const project = projects.find(item => item.slug === slug);
    return project ? [{ slug, name: project.name, kind: study.kind, card: study.card, image: study.image }] : [];
  });
  return (
    <>
      <SiteHeader />
      <main id="main-content" className={`page-frame ${styles.page}`} data-page="work">
        <PortfolioBrowser portfolio={getPortfolio(projects)} cases={cases} initialFilter={typeof filtre === 'string' ? filtre : 'tout'} />
        <PageCta id="work-contact-title" variant="showcase" title="Votre projet est le prochain."
          body="Devis gratuit, réponse en moins de 24 h."
          action="Demander un devis gratuit" secondary={{ href: '/#services', label: 'Nos services' }}
          image={{ src: '/content/portfolio/landalucci/case-study/qamraya-moment.jpg', alt: 'Un moment du film Qamraya pour Landalucci', position: 'center 30%' }} />
        <SiteFooter variant="work" />
      </main>
    </>
  );
}
