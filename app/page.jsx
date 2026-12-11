import SiteHeader from '../components/layout/site-header.jsx';
import SplashLoader from '../components/layout/splash-loader.jsx';
import HomeHero from '../components/home/hero.jsx';
import ClientReferences from '../components/home/client-references.jsx';
import SelectedProjects from '../components/home/selected-projects.jsx';
import HomeServices from '../components/home/services.jsx';
import Collaboration from '../components/home/collaboration.jsx';
import AgencyNote from '../components/home/agency-note.jsx';
import HomeContact from '../components/home/contact.jsx';

export default function HomePage() {
  return (
    <>
      <SplashLoader />
      <SiteHeader />
      <main id="main-content" className="page-frame" data-page="home">
        <HomeHero />
        <ClientReferences />
        <SelectedProjects />
        <HomeServices />
        <Collaboration />
        <AgencyNote />
        <HomeContact />
      </main>
    </>
  );
}
