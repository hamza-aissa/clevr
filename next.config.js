/** @type {import('next').NextConfig} */
const isGithubPages = process.env.GITHUB_PAGES === 'true';

const nextConfig = {
  poweredByHeader: false,
  output: 'export',
  trailingSlash: true,
  basePath: isGithubPages ? '/clevr' : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
