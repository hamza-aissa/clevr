// Facts given to Google (schema.org). Only what is visible or true on the site.
import { arabic } from '../content/ar/index.js';
import { absoluteSiteUrl, getSiteOrigin } from './site-url.js';
import { localizePath, translate } from './translate.js';

const originOrDefault = () => getSiteOrigin() ?? 'https://clevr-agency.com';

const inLocale = (text, locale) => locale === 'ar' ? translate(arabic, text) : text;

export function getBreadcrumb(trail, origin = originOrDefault(), locale = 'fr') {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Accueil', '/'], ...trail].map(([name, path], index) => ({ '@type': 'ListItem', position: index + 1, name: inLocale(name, locale), item: absoluteSiteUrl(localizePath(path, locale), origin) })),
  };
}

export function getAgencyGraph(origin = originOrDefault()) {
  const url = absoluteSiteUrl('/', origin);
  return { '@context': 'https://schema.org', '@graph': [
    // Name shown above the link in Google results.
    { '@type': 'WebSite', '@id': `${origin}/#website`, url, name: 'Clevr Agency', alternateName: ['Clevr', 'clevr-agency.com'], inLanguage: ['fr', 'ar'], publisher: { '@id': `${origin}/#agency` } },
    {
      '@type': 'ProfessionalService', '@id': `${origin}/#agency`, name: 'Clevr Agency', legalName: 'Clevr Growth Agency', url,
      logo: absoluteSiteUrl('/brand/clevr-logo.png', origin), image: absoluteSiteUrl('/og-image.jpg', origin),
      description: 'Agence de croissance digitale à La Marsa : stratégie, tournage et montage de vos reels.', foundingDate: '2024',
      email: 'contact@clevr-agency.com', telephone: '+216 28 762 120',
      address: { '@type': 'PostalAddress', addressLocality: 'La Marsa', addressRegion: 'Tunis', addressCountry: 'TN' },
      areaServed: { '@type': 'Country', name: 'Tunisie' }, sameAs: ['https://www.instagram.com/clevr.agency/', 'https://www.facebook.com/clevragency'],
    },
  ] };
}

export function getServiceGraph(service, description, path, locale = 'fr', origin = originOrDefault()) {
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Service', name: service.title, serviceType: service.title, description, url: absoluteSiteUrl(localizePath(path, locale), origin), areaServed: { '@type': 'Country', name: 'Tunisie' },
      provider: { '@type': 'ProfessionalService', '@id': `${origin}/#agency`, name: 'Clevr Agency', url: absoluteSiteUrl('/', origin) } },
    getBreadcrumb([['Nos services', '/#services'], [service.title, path]], origin, locale),
  ] };
}

export function getProjectGraph(project, { description, image, locale = 'fr' }, origin = originOrDefault()) {
  const path = `/work/${project.slug}`;
  return { '@context': 'https://schema.org', '@graph': [
    { '@type': 'CreativeWork', name: project.name, description, url: absoluteSiteUrl(localizePath(path, locale), origin), image: absoluteSiteUrl(image, origin), inLanguage: locale,
      creator: { '@type': 'ProfessionalService', '@id': `${origin}/#agency`, name: 'Clevr Agency', url: absoluteSiteUrl('/', origin) } },
    getBreadcrumb([['Nos réalisations', '/work'], [project.name, path]], origin, locale),
  ] };
}
