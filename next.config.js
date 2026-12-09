import { projects } from './lib/projects.js';

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/about.html', destination: '/about', permanent: true },
      { source: '/work.html', destination: '/work', permanent: true },
      { source: '/contact.html', destination: '/contact', permanent: true },
      { source: '/actualites.html', destination: '/blog', permanent: true },
      ...projects.map(({ slug }) => ({
        source: `/project-${slug}.html`,
        destination: `/work/${slug}`,
        permanent: true
      }))
    ];
  }
};

export default nextConfig;
