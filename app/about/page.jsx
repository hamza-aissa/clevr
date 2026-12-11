import { withBasePath } from '../../lib/paths.js';
import SiteHeader from '../../components/layout/site-header.jsx';
import SiteFooter from '../../components/layout/site-footer.jsx';
import Team from '../../components/layout/team.jsx';
import AboutHero from '../../components/about/hero.jsx';
import AboutManifesto from '../../components/about/manifesto.jsx';
import AboutStory from '../../components/about/story.jsx';
import AgencyPhilosophy from '../../components/about/philosophy.jsx';
import AgencyValues from '../../components/about/values.jsx';
import PageCta from '../../components/ui/page-cta.jsx';
import TickerSection from '../../components/about/TickerSection.jsx';

export const metadata = {
  title: 'À propos de Clevr Agency | Chedly Omrane',
  description: 'Découvrez Clevr Agency et son fondateur Chedly Omrane : une approche de terrain pour relier votre expertise à une présence en ligne claire et crédible.'
};

export default function AboutPage() {
  return (
    <>
      <div aria-hidden="true" className="scroll-signal fixed z-[90] top-[auto] right-0 bottom-0 left-0 h-[2px] [background:#a8b5a055] pointer-events-none [&_i]:block [&_i]:w-full [&_i]:h-full [&_i]:[background:var(--surface-accent)] [&_i]:[transform-origin:left_center]"><i /></div>
      <SiteHeader />
      <main className="page-frame inner-page z-[1] min-h-[100svh] [transform-origin:center_top] [background:var(--surface)] text-black [&.is-previous-page]:z-0 [&.is-next-page]:top-0 [&.is-next-page]:right-0 [&.is-next-page]:bottom-0 [&.is-next-page]:left-0 [&.is-next-page]:z-[40] [.page-frame&]:[background:var(--surface)] [.page-frame&]:text-foreground" data-page="about">
        <AboutHero />
        <AboutManifesto />
        <AboutStory />
        <Team />
        <TickerSection />
        <AgencyPhilosophy />
        <AgencyValues />
        <PageCta prompt="Construisons quelque chose de juste." href={withBasePath("/contact")} title="Écrivez-nous" action="Commencer" />
        <SiteFooter variant="about" />
      </main>
    </>
  );
}
