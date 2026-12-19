import { getArticleShareImage } from '../content/article-covers.js';
import { getPublishedBlogPosts, getPublishedProjects } from '../lib/cms.js';
import { services } from '../content/services.js';
import { localizePath } from '../lib/translate.js';
import { absoluteSiteUrl, getSiteOrigin } from '../lib/site-url.js';

export const dynamic = "force-dynamic";
export default async function sitemap() {
  const [blogPosts, projects] = await Promise.all([getPublishedBlogPosts(), getPublishedProjects()]);
  const origin = getSiteOrigin();
  if (!origin) return [];
  const pages = ['/', '/about', '/work', '/contact', '/faq', '/mentions-legales', '/confidentialite', '/cookies', ...services.map(service => `/services/${service.id}`), ...projects.map(project => `/work/${project.slug}`)];
  return [
    // Every page exists in French and in Arabic; the articles only in French.
    ...pages.flatMap(path => {
      const languages = { fr: absoluteSiteUrl(path, origin), ar: absoluteSiteUrl(localizePath(path, 'ar'), origin) };
      return [languages.fr, languages.ar].map(url => ({ url, alternates: { languages } }));
    }),
    ...(blogPosts.length ? [{ url: absoluteSiteUrl('/blog', origin) }] : []),
    ...blogPosts.map(post => ({
      url: absoluteSiteUrl(`/blog/${post.slug}`, origin),
      lastModified: post.updatedAt ?? post.publishedAt,
      images: [absoluteSiteUrl(getArticleShareImage(post), origin)],
    })),
  ];
}
