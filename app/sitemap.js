import { blogPosts } from '../lib/blog.js';
import { projects } from '../lib/projects.js';
import { services } from '../content/services.js';
import { absoluteSiteUrl, getSiteOrigin } from '../lib/site-url.js';

export default function sitemap() {
  const origin = getSiteOrigin();
  if (!origin) return [];
  const pages = ['/', '/about', '/work', '/contact', '/faq', '/blog', ...services.map(service => `/services/${service.id}`), ...projects.map(project => `/work/${project.slug}`)];
  return [
    ...pages.map(path => ({ url: absoluteSiteUrl(path, origin) })),
    ...blogPosts.map(post => ({
      url: absoluteSiteUrl(`/blog/${post.slug}`, origin),
      lastModified: post.updatedAt ?? post.publishedAt,
      images: [absoluteSiteUrl(post.image, origin)],
    })),
  ];
}
