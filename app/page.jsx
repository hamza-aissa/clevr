import { getPageMetadata } from '../lib/page-seo.js';
import HomeKpis from '../components/home/kpis.jsx';
import HomeNews from '../components/home/news.jsx';
import { getHomepageContent } from '../lib/cms.js';
import SiteHeader from '../components/layout/site-header.jsx';
import SplashLoader from '../components/layout/splash-loader.jsx';
import HomeHero from '../components/home/hero.jsx';
import ClientReferences from '../components/home/client-references.jsx';
import SelectedProjects from '../components/home/selected-projects.jsx';
import HomeServices from '../components/home/services.jsx';
import Collaboration from '../components/home/collaboration.jsx';
import HomeContact from '../components/home/contact.jsx';
import SiteFooter from '../components/layout/site-footer.jsx';
import AgencyStructuredData from '../components/home/agency-structured-data.jsx';

export const metadata = getPageMetadata({
  path: '/',
  title: 'Clevr Agency | Agence de croissance digitale à La Marsa',
  description: 'Clevr Agency, agence de croissance digitale à La Marsa : stratégie, tournage et montage de vos reels. Devis gratuit, réponse en moins de 24 h.',
});
export const dynamic = "force-dynamic";
export default async function HomePage() {
  const { metrics, articles, reels, creations } = await getHomepageContent();
  return (
    <>
      <AgencyStructuredData />
      <SplashLoader />
      <SiteHeader />
      <main id="main-content" className="page-frame" data-page="home">
        <HomeHero />
        <HomeKpis metrics={metrics} />
        <ClientReferences />
        <SelectedProjects reels={reels} />
        <HomeServices />
        <Collaboration creations={creations} />
        <HomeContact />
        <HomeNews articles={articles} />
        <SiteFooter />
      </main>
    </>
  );
}
