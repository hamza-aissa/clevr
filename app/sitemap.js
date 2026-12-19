import { getArticleShareImage } from '../content/article-covers.js';
import { getPublishedBlogPosts, getPublishedProjects } from '../lib/cms.js';
import { services } from '../content/services.js';
import { absoluteSiteUrl, getSiteOrigin } from '../lib/site-url.js';

export const dynamic = "force-dynamic";
export default async function sitemap() {
  const [blogPosts, projects] = await Promise.all([getPublishedBlogPosts(), getPublishedProjects()]);
  const origin = getSiteOrigin();
  if (!origin) return [];
  const pages = ['/', '/about', '/work', '/contact', '/faq', ...(blogPosts.length ? ['/blog'] : []), '/mentions-legales', '/confidentialite', '/cookies', ...services.map(service => `/services/${service.id}`), ...projects.map(project => `/work/${project.slug}`)];
  return [
    ...pages.map(path => ({ url: absoluteSiteUrl(path, origin) })),
    ...blogPosts.map(post => ({
      url: absoluteSiteUrl(`/blog/${post.slug}`, origin),
      lastModified: post.updatedAt ?? post.publishedAt,
      images: [absoluteSiteUrl(getArticleShareImage(post), origin)],
    })),
  ];
}
