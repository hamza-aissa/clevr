// Groups the published projects by what visitors look for: a format (videos,
// photos, websites) or a line of business. Formats are read from the media of
// each project; the line of business comes from the CMS, or from this list.
import { projectMediaDimensions } from '../content/project-media-dimensions.js';
import { favoritePhotos, favoriteVideos } from '../content/favorites.js';
import { websites } from '../content/websites.js';

export const sectors = [
  { id: 'startups', label: 'Startups', title: 'Pour les startups.' },
  { id: 'cafes-restaurants', label: 'Cafés & restaurants', title: 'Pour les cafés et les restaurants.' },
  { id: 'immobilier', label: 'Immobilier', title: 'Pour l’immobilier.' },
  { id: 'mode', label: 'Mode', title: 'Pour les marques de mode.' },
  { id: 'commerces-services', label: 'Commerces & services', title: 'Pour les commerces et les services.' },
  { id: 'evenements', label: 'Événements', title: 'Pour les événements.' },
  { id: 'formation-experts', label: 'Formation & experts', title: 'Pour la formation et les experts.' },
];

const defaultSectors = {
  ishri: 'startups', archigora: 'startups',
  darkafe: ['cafes-restaurants', 'commerces-services'], porto: 'cafes-restaurants', laffa: 'cafes-restaurants',
  'first-step-immobiliere': 'immobilier',
  landalucci: 'mode', 'remember-me': 'mode', 'sg-creations': 'mode',
  'le-scandinave': 'commerces-services', electroshop: 'commerces-services', 'le-cercle-ibiza': 'commerces-services',
  'marwen-riahi': 'formation-experts', defensy: 'evenements', asia: 'evenements', apex: 'formation-experts', idium: 'formation-experts',
  'forum-orientation-oit': 'evenements', melkart: 'formation-experts',
};

// A project can belong to several lines of business.
export function getProjectSectors(project) {
  const chosen = [project.sector ?? []].flat().filter(Boolean);
  return chosen.length ? chosen : [defaultSectors[project.slug] ?? []].flat();
}

const favorites = [...favoriteVideos, ...favoritePhotos];
const rank = item => { const index = favorites.indexOf(item.src); return index < 0 ? favorites.length : index; };
// Favourites first; the sort is stable, so the others keep the order of their project.
const byPreference = (a, b) => rank(a) - rank(b);

export function getProjectMedia(project) {
  return (project.sections ?? []).flatMap(section => [...(section.items ?? []), ...(section.more?.items ?? [])])
    .filter(item => item?.src && (item.type === 'video' || item.type === 'image'))
    .map(item => {
      const size = projectMediaDimensions[item.src] ?? projectMediaDimensions[item.poster] ?? {};
      return {
        type: item.type, src: item.src, poster: item.poster || undefined, alt: item.alt || `${project.name}, réalisation Clevr`,
        caption: project.name, project: project.name, slug: project.slug, width: item.width ?? size.width, height: item.height ?? size.height,
      };
    })
    .sort(byPreference);
}

// One item per project in turn, so the same client never fills a whole row.
function interleave(lists) {
  const result = [];
  for (let i = 0; lists.some(list => i < list.length); i++) for (const list of lists) if (list[i]) result.push(list[i]);
  return result;
}

export function getPortfolio(projects) {
  const entries = projects.map(project => {
    const media = getProjectMedia(project);
    return {
      slug: project.slug, name: project.name, sectors: getProjectSectors(project),
      description: project.listing?.description ?? project.headline, status: project.listing?.status ?? '', cover: project.listing?.cover ?? null,
      // Screens and documents illustrate their project; they are not photo shoots.
      isWebsite: project.group === 'Solutions digitales' || (!project.group && project.slug === 'le-scandinave'),
      hasShooting: project.group !== 'Solutions digitales' && !['le-scandinave', 'le-cercle-ibiza'].includes(project.slug),
      site: websites[project.slug] ?? null,
      media,
    };
  });
  return {
    entries,
    videos: interleave(entries.map(entry => entry.media.filter(item => item.type === 'video'))).sort(byPreference),
    photos: interleave(entries.filter(entry => entry.hasShooting).map(entry => entry.media.filter(item => item.type === 'image'))).sort(byPreference),
    websites: entries.filter(entry => entry.isWebsite),
    sectors: sectors.filter(sector => entries.some(entry => entry.sectors.includes(sector.id))),
  };
}
