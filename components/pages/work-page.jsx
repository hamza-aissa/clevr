import { getPageMetadata } from '../../lib/page-seo.js';
import { getT, tr, trMedia } from '../../lib/i18n.js';
import SiteHeader from '../layout/site-header.jsx';
import SiteFooter from '../layout/site-footer.jsx';
import PageCta from '../ui/page-cta.jsx';
import PortfolioBrowser from '../portfolio/portfolio-browser.jsx';
import { featuredCases, pinnedCases } from '../../content/featured-cases.js';
import { getPublishedProjects, getListedProjects } from '../../lib/cms.js';
import { getPortfolio } from '../../lib/portfolio.js';
import styles from '../../styles/work.module.css';

export const getMetadata = locale => getPageMetadata({
  locale,
  path: '/work',
  title: 'Nos réalisations : vidéos, photos et sites | Clevr Agency',
  description: 'Reels, shootings photo, sites et études de cas : le travail de Clevr Agency pour les startups, les cafés, l’immobilier, la mode et les commerces en Tunisie.',
});

export default async function WorkPage({ searchParams }) {
  const { filtre } = await searchParams;
  const t = getT();
  const projects = getListedProjects(await getPublishedProjects());
  const cases = pinnedCases.flatMap(slug => {
    const study = tr(featuredCases[slug]);
    const project = projects.find(item => item.slug === slug);
    return project ? [{ slug, name: project.name, kind: study.kind, card: study.card, proof: study.proof }] : [];
  });
  const found = getPortfolio(projects);
  const portfolio = { ...tr({ ...found, entries: [], videos: [], photos: [], websites: [] }), videos: trMedia(found.videos), photos: trMedia(found.photos),
    ...Object.fromEntries(['entries', 'websites'].map(key => [key, found[key].map(entry => ({ ...tr(entry), media: trMedia(entry.media) }))])) };
  return (
    <>
      <SiteHeader />
      <main id="main-content" className={`page-frame ${styles.page}`} data-page="work">
        <PortfolioBrowser portfolio={portfolio} cases={cases} studies={Object.keys(featuredCases).filter(slug => !featuredCases[slug].label)} initialFilter={typeof filtre === 'string' ? filtre : 'tout'} />
        <PageCta id="work-contact-title" variant="showcase" title={t('Votre projet est le prochain.')}
          body={t('Devis gratuit, réponse en moins de 24 h.')}
          action={t('Demander un devis gratuit')} secondary={{ href: '/#services', label: t('Nos services') }}
          image={{ src: '/content/portfolio/remember-me/dsc00440.webp', alt: t('Une photo du shooting Remember Me pour Dexon'), position: 'center 22%' }} />
        <SiteFooter variant="work" />
      </main>
    </>
  );
}
