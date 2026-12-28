import { getPageMetadata } from '../../lib/page-seo.js';
import { tr } from '../../lib/i18n.js';
import HomeKpis from '../home/kpis.jsx';
import HomeNews from '../home/news.jsx';
import { getHomepageContent } from '../../lib/cms.js';
import SiteHeader from '../layout/site-header.jsx';
import SplashLoader from '../layout/splash-loader.jsx';
import HomeHero from '../home/hero.jsx';
import ClientReferences from '../home/client-references.jsx';
import SelectedProjects from '../home/selected-projects.jsx';
import HomeServices from '../home/services.jsx';
import Collaboration from '../home/collaboration.jsx';
import HomeContact from '../home/contact.jsx';
import PortfolioWall from '../home/portfolio-wall.jsx';
import SiteFooter from '../layout/site-footer.jsx';
import AgencyStructuredData from '../home/agency-structured-data.jsx';

export const getMetadata = locale => getPageMetadata({
  locale,
  path: '/',
  title: 'Clevr Agency | Agence de croissance digitale à La Marsa',
  description: 'Clevr Agency, agence de croissance digitale à La Marsa : stratégie, tournage et montage de vos reels. Devis gratuit, réponse en moins de 24 h.',
});
export default async function HomePage() {
  const { metrics, articles, reels, creations } = await getHomepageContent();
  return (
    <>
      <AgencyStructuredData />
      <SplashLoader />
      <SiteHeader />
      <main id="main-content" className="page-frame" data-page="home">
        <HomeHero />
        <HomeKpis metrics={tr(metrics)} />
        <ClientReferences />
        <SelectedProjects reels={reels} />
        <HomeServices />
        <Collaboration creations={creations} />
        <HomeContact />
        <HomeNews articles={articles} />
        <PortfolioWall />
        <SiteFooter />
      </main>
    </>
  );
}
