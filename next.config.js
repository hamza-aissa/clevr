/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: '/actualites.html',
        destination: '/blog',
        permanent: true
      }
    ];
  }
};

export default nextConfig;
