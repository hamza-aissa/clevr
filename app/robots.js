import { absoluteSiteUrl } from '../lib/site-url.js';

// Rendered on request: SITE_URL is not known while the site is being built.
export const dynamic = 'force-dynamic';

export default function robots() {
  const sitemap = absoluteSiteUrl('/sitemap.xml');
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/api/', '/preview/'] },
    ...(sitemap ? { sitemap } : {}),
  };
}
