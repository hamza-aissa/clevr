import { getPageMetadata } from '../../lib/page-seo.js';
import { getT } from '../../lib/i18n.js';
import SiteHeader from '../layout/site-header.jsx';
import SiteFooter from '../layout/site-footer.jsx';
import AboutHero from '../about/hero.jsx';
import AboutMission from '../about/mission.jsx';
import AboutBand from '../about/band.jsx';
import AgencyValues from '../about/values.jsx';
import PageCta from '../ui/page-cta.jsx';

export const getMetadata = locale => getPageMetadata({
  locale,
  path: '/about',
  title: 'L’agence, à La Marsa depuis 2024 | Clevr Agency',
  description: 'Clevr Agency, agence de croissance digitale à La Marsa depuis 2024 : stratégie, tournage et montage de vos reels.',
});

export default function AboutPage() {
  const t = getT();
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="page-frame inner-page z-[1] min-h-[100svh] [transform-origin:center_top] [background:var(--surface)] text-black [&.is-previous-page]:z-0 [&.is-next-page]:top-0 [&.is-next-page]:right-0 [&.is-next-page]:bottom-0 [&.is-next-page]:left-0 [&.is-next-page]:z-[40] [.page-frame&]:[background:var(--surface)] [.page-frame&]:text-foreground" data-page="about">
        <AboutHero />
        <AboutMission />
        <AboutBand />
        <AgencyValues />
        <PageCta id="about-contact-title" variant="conversation" title={t('Parlons de votre projet.')}
          body={t('Quelques lignes suffisent. Devis gratuit, réponse en moins de 24 h.')}
          href="/contact" action={t('Demander un devis gratuit')} secondary={{ href: '/work', label: t('Voir nos projets') }} />
        <SiteFooter variant="about" />
      </main>
    </>
  );
}
