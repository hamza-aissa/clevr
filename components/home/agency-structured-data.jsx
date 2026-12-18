import { serializeStructuredData } from '../../lib/blog-seo.js';
import { absoluteSiteUrl, getSiteOrigin } from '../../lib/site-url.js';

// Lets Google show Clevr as a local agency in La Marsa (name, logo, contact, Instagram).
export default function AgencyStructuredData() {
  const origin = getSiteOrigin() ?? 'https://clevr-agency.com';
  const data = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': `${origin}/#agency`,
    name: 'Clevr Agency',
    url: absoluteSiteUrl('/', origin),
    logo: absoluteSiteUrl('/brand/clevr-logo.png', origin),
    image: absoluteSiteUrl('/og-image.jpg', origin),
    description: 'Stratégie de contenu, direction créative et production photo & vidéo pour les experts et les entreprises.',
    email: 'contact@clevr-agency.com',
    telephone: '+216 28 762 120',
    address: { '@type': 'PostalAddress', addressLocality: 'La Marsa', addressRegion: 'Tunis', addressCountry: 'TN' },
    areaServed: 'TN',
    sameAs: ['https://www.instagram.com/clevr.agency/'],
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(data) }} />;
}
