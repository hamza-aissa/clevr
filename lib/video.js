import { favoriteVideos } from '../content/favorites.js';

// Raise this number each time video files are re-encoded under the same name: Cloudflare
// keeps them for a month (next.config.js) and would go on serving the previous ones.
const VERSION = 2;
export const videoUrl = src => (/^\/content\/.+\.mp4$/.test(src ?? '') ? `${src}?v=${VERSION}` : src);

// Silent 8-second excerpts (200 to 500 KB instead of several MB) for the moving cards of the
// home page. Made for every favourite video, next to the original: "name-apercu.mp4".
export const excerptUrl = src => videoUrl(favoriteVideos.includes(src) ? src.replace(/\.mp4$/, '-apercu.mp4') : src);
