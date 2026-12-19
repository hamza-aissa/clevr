import { getPageMetadata } from '../../lib/page-seo.js';
import SiteHeader from '../../components/layout/site-header.jsx';
import SiteFooter from '../../components/layout/site-footer.jsx';
import ContactIntro from '../../components/contact/contact-intro.jsx';
import { getPublishedProject } from '../../lib/cms.js';

export const metadata = getPageMetadata({
  path: '/contact',
  title: 'Contact et devis gratuit | Clevr Agency',
  description: 'Demandez un devis gratuit à Clevr Agency, agence de croissance digitale à La Marsa. Réponse en moins de 24 h.',
});

export default async function ContactPage({ searchParams }) {
  const query = await searchParams;
  const project = typeof query.project === 'string' ? await getPublishedProject(query.project) : null;
  const projectContext = project ? { name: project.name, slug: project.slug } : null;
  return (
    <main id="main-content" className="page-frame inner-page contact-page z-[1] min-h-[100svh] [transform-origin:center_top] [background:var(--surface)] text-black [&.is-previous-page]:z-0 [&.is-next-page]:top-0 [&.is-next-page]:right-0 [&.is-next-page]:bottom-0 [&.is-next-page]:left-0 [&.is-next-page]:z-[40] [.page-frame&]:[background:var(--surface)] [.page-frame&]:text-foreground" data-page="contact">
      <SiteHeader />
      <ContactIntro projectContext={projectContext} />
      <SiteFooter variant="contact" />
    </main>
  );
}
