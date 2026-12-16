import { absoluteSiteUrl } from '../lib/site-url.js';

export default function robots() {
  const sitemap = absoluteSiteUrl('/sitemap.xml');
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/preview/'] },
    ...(sitemap ? { sitemap } : {}),
  };
}
