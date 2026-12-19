// Title, description, official address and share card of a page, in one place.
const defaultImage = '/og-image.jpg';

export function getPageMetadata({ path, title, description, image = defaultImage, imageAlt = 'Clevr Agency — Votre valeur. Rendue visible.' }) {
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt }];
  return {
    title, description,
    alternates: { canonical: path },
    openGraph: { type: 'website', siteName: 'Clevr Agency', locale: 'fr_FR', title, description, url: path, images },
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
  const full = `${name}, ${kind.charAt(0).toLowerCase()}${kind.slice(1)} | Clevr Agency`;
  return full.length <= limit ? full : `${name} | Clevr Agency`;
}
