import SiteHeader from '../components/layout/site-header.jsx';
import SplashLoader from '../components/layout/splash-loader.jsx';
import HomeHero from '../components/home/hero.jsx';
import AgencyStatement from '../components/home/agency-statement.jsx';
import SelectedProjects from '../components/home/selected-projects.jsx';
import HomeServices from '../components/home/services.jsx';
import AgencyNote from '../components/home/agency-note.jsx';
import Team from '../components/layout/team.jsx';
import HomeNews from '../components/home/news.jsx';
import HomeContact from '../components/home/contact.jsx';

export default function HomePage() {
  return (
    <>
      <div aria-hidden="true" className="scroll-signal fixed z-[90] top-[auto] right-0 bottom-0 left-0 h-[2px] [background:#a8b5a055] pointer-events-none [&_i]:block [&_i]:w-full [&_i]:h-full [&_i]:[background:var(--green)] [&_i]:[transform-origin:left_center]"><i /></div>
      <SplashLoader />
      <SiteHeader />
      <main className="page-frame z-[1] min-h-[100svh] [transform-origin:center_top] [background:var(--surface)] [&.is-previous-page]:z-0 [&.is-next-page]:top-0 [&.is-next-page]:right-0 [&.is-next-page]:bottom-0 [&.is-next-page]:left-0 [&.is-next-page]:z-[40]" data-page="home">
        <HomeHero />
        <AgencyStatement />
        <SelectedProjects />
        <HomeServices />
        <AgencyNote />
        <Team />
        <HomeNews />
        <HomeContact />
      </main>
    </>
  );
}
