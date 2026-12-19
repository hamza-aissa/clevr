import { projects } from './lib/projects.js';

// Pages fusionnées dans l’étude de cas « Le Scandinave ».
const scandinaveSlugs = ['scandinave', 'le-scandinave-contenu', 'le-scandinave-systeme-v1', 'clevr-nexus-prototype'];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  output: "standalone",
  async headers() {
    // Videos, photos and logos: kept one day by the visitor's browser and refreshed in the background.
    return [
      { source: '/content/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=86400, stale-while-revalidate=604800' }] },
      { source: '/brand/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800, stale-while-revalidate=2592000' }] },
      // The server sends slowly (home connection): Cloudflare keeps each video for a month.
      // A re-encoded video needs a new VERSION in lib/video.js.
      { source: '/content/:path*.mp4', headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000' }, { key: 'CDN-Cache-Control', value: 'public, max-age=2592000' }] },
    ];
  },
  async redirects() {
    return [
      { source: '/:path*', has: [{ type: 'host', value: 'www.clevr-agency.com' }], destination: 'https://clevr-agency.com/:path*', permanent: true },
      // Archinest is the former name of Archigora.
      { source: '/work/archinest', destination: '/work/archigora', permanent: true },
      ...['analyse', 'amelioration'].map(slug => ({ source: `/services/${slug}`, destination: '/services/suivi-optimisation', permanent: true })),
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/about.html', destination: '/about', permanent: true },
      { source: '/work.html', destination: '/work', permanent: true },
      { source: '/contact.html', destination: '/contact', permanent: true },
      { source: '/actualites.html', destination: '/blog', permanent: true },
      ...scandinaveSlugs.flatMap(slug => [`/work/${slug}`, `/project-${slug}.html`].map(source => ({
        source,
        destination: '/work/le-scandinave',
        permanent: true
      }))),
      ...projects.map(({ slug }) => ({
        source: `/project-${slug}.html`,
        destination: `/work/${slug}`,
        permanent: true
      }))
    ];
  }
};

export default nextConfig;
