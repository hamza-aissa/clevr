import { projects } from './lib/projects.js';

// Pages fusionnées dans l’étude de cas « Le Scandinave ».
const scandinaveSlugs = ['scandinave', 'le-scandinave-contenu', 'le-scandinave-systeme-v1', 'clevr-nexus-prototype'];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  output: "standalone",
  async redirects() {
    return [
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
