// Title, description, official address and share card of a page, in one place.
import { arabic } from '../content/ar/index.js';
import { localizePath, translate } from './translate.js';

const defaultImage = '/og-image.jpg';

// Both languages point to each other, so Google shows the right one. The share images carry
// French text: the Arabic pages use one Arabic image.
export function getPageMetadata({ path, locale = 'fr', bilingual = true, ...page }) {
  const isArabic = locale === 'ar';
  const t = text => isArabic ? translate(arabic, text) : text;
  const title = t(page.title), description = t(page.description);
  const image = isArabic ? '/og-image-ar.jpg' : page.image ?? defaultImage;
  const imageAlt = t(page.imageAlt ?? 'Clevr Agency — Votre valeur. Rendue visible.');
  const address = localizePath(path, locale);
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt }];
  return {
    title, description,
    alternates: { canonical: address, ...(bilingual ? { languages: { fr: path, ar: localizePath(path, 'ar'), 'x-default': path } } : {}) },
    openGraph: { type: 'website', siteName: 'Clevr Agency', locale: isArabic ? 'ar_TN' : 'fr_FR', title, description, url: address, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

// Titles seen in Google, with the words people search for (60 characters at most).
export const serviceTitles = {
  strategie: 'Stratégie de contenu à La Marsa | Clevr Agency',
  'scripts-scenarios': 'Scripts de reels et de vidéos | Clevr Agency',
  tournage: 'Tournage vidéo et photo à La Marsa | Clevr Agency',
  montage: 'Montage de vidéos et de reels | Clevr Agency',
  publication: 'Publication sur vos réseaux sociaux | Clevr Agency',
  'suivi-optimisation': 'Suivi et analyse de vos réseaux | Clevr Agency',
};
export const getServiceShareImage = id => `/content/covers/partage/service-${id}.jpg`;
export const getProjectShareImage = slug => `/content/covers/partage/${slug}.jpg`;

export function getProjectTitle(name, kind, limit = 60) {
  const full = `${name}${/[\u0600-\u06ff]/.test(kind) ? '،' : ','} ${kind.charAt(0).toLowerCase()}${kind.slice(1)} | Clevr Agency`;
  return full.length <= limit ? full : `${name} | Clevr Agency`;
}
