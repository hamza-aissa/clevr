import SiteHeader from '../../components/layout/site-header.jsx';
import SiteFooter from '../../components/layout/site-footer.jsx';
import Team from '../../components/layout/team.jsx';
import AboutHero from '../../components/about/hero.jsx';
import AboutManifesto from '../../components/about/manifesto.jsx';
import AboutStory from '../../components/about/story.jsx';
import AgencyPhilosophy from '../../components/about/philosophy.jsx';
import AgencyValues from '../../components/about/values.jsx';
import PageCta from '../../components/ui/page-cta.jsx';

export const metadata = {
  title: 'À propos de Clevr Agency',
  description: 'Clevr Agency, agence de croissance digitale à La Marsa depuis 2024 : stratégie, tournage et montage de vos reels.'
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="page-frame inner-page z-[1] min-h-[100svh] [transform-origin:center_top] [background:var(--surface)] text-black [&.is-previous-page]:z-0 [&.is-next-page]:top-0 [&.is-next-page]:right-0 [&.is-next-page]:bottom-0 [&.is-next-page]:left-0 [&.is-next-page]:z-[40] [.page-frame&]:[background:var(--surface)] [.page-frame&]:text-foreground" data-page="about">
        <AboutHero />
        <AboutManifesto />
        <AboutStory />
        <Team />
        <AgencyPhilosophy />
        <AgencyValues />
        <PageCta id="about-contact-title" variant="conversation" title="Parlons de votre projet."
          body="Quelques lignes suffisent. Devis gratuit, réponse en moins de 24 h."
          href="/contact" action="Demander un devis gratuit" secondary={{ href: '/work', label: 'Voir nos projets' }} />
        <SiteFooter variant="about" />
      </main>
    </>
  );
}
