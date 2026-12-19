import { getArticleCover, getArticleShareImage } from '../content/article-covers.js';
import { absoluteSiteUrl, getSiteOrigin } from './site-url.js';

const publisher = 'Clevr Agency';
// Default share card (public/og-image.jpg), used when a page has no image of its own.
const defaultImage = { url: '/og-image.jpg', width: 1200, height: 630, alt: 'Clevr Agency — Votre valeur. Rendue visible.' };
const blogTitle = 'Actualités | Stratégie, contenu et projets — Clevr';
const blogDescription = 'Des réflexions de Clevr Agency sur la stratégie, la création de contenu et les projets.';

export function getBlogIndexMetadata(origin = getSiteOrigin()) {
  const url = absoluteSiteUrl('/blog', origin);
  return {
    title: blogTitle,
    description: blogDescription,
    alternates: {
      ...(url ? { canonical: url } : {}),
      types: { 'application/rss+xml': absoluteSiteUrl('/blog/rss.xml', origin) ?? '/blog/rss.xml' },
    },
    openGraph: { title: blogTitle, description: blogDescription, type: 'website', siteName: publisher, locale: 'fr_FR', images: [defaultImage], ...(url ? { url } : {}) },
    twitter: { card: 'summary_large_image', title: blogTitle, description: blogDescription, images: [defaultImage] },
  };
}

// Google cuts titles around 60 characters: the brand is added only when it fits, and a
// longer title keeps the part before its colon when that part stands on its own.
export function getArticleSeoTitle(title, limit = 60) {
  const suffix = ' | Clevr Agency';
  const clean = title.trim().replace(/\.$/, '');
  if (clean.length + suffix.length <= limit) return clean + suffix;
  if (clean.length <= limit) return clean;
  const head = clean.split(/\s:\s/)[0];
  return head !== clean && head.length >= 20 && head.length + suffix.length <= limit ? head + suffix : clean;
}

export function getBlogArticleMetadata(post, origin = getSiteOrigin()) {
  const url = absoluteSiteUrl(`/blog/${post.slug}`, origin);
  const image = post.image ? absoluteSiteUrl(getArticleShareImage(post), origin) : undefined;
  const images = image ? [{ url: image, alt: post.imageAlt }] : [defaultImage];
  return {
    title: getArticleSeoTitle(post.title),
    description: post.excerpt,
    ...(url ? { alternates: { canonical: url } } : {}),
    openGraph: {
      type: 'article',
      siteName: publisher,
      locale: 'fr_FR',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      ...(post.updatedAt ? { modifiedTime: post.updatedAt } : {}),
      ...(url ? { url } : {}),
      images,
      tags: post.tags,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt,
      images,
    },
  };
}

export function getBlogStructuredData(post, origin = getSiteOrigin()) {
  const url = absoluteSiteUrl(`/blog/${post.slug}`, origin);
  const image = absoluteSiteUrl(getArticleShareImage(post), origin);
  const organization = { '@type': 'Organization', name: publisher, ...(origin ? { url: origin } : {}) };
  const article = {
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    ...(post.updatedAt ? { dateModified: post.updatedAt } : {}),
    author: organization,
    publisher: organization,
    articleSection: post.category,
    keywords: post.tags.join(', '),
    inLanguage: 'fr',
    timeRequired: `PT${post.readingMinutes}M`,
    ...(url ? { '@id': `${url}#article`, url, mainEntityOfPage: { '@type': 'WebPage', '@id': url } } : {}),
    ...(image ? { image: {
      '@type': 'ImageObject', url: image, caption: post.imageAlt,
      ...(post.imageCredit && !getArticleCover(post) ? { creditText: post.imageCredit.name, license: post.imageCredit.licenseUrl } : {}),
    } } : {}),
  };

  const graph = [article];
  if (origin) graph.push({
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: absoluteSiteUrl('/', origin) },
      { '@type': 'ListItem', position: 2, name: 'Actualités', item: absoluteSiteUrl('/blog', origin) },
      { '@type': 'ListItem', position: 3, name: post.title, item: url },
    ],
  });
  return { '@context': 'https://schema.org', '@graph': graph };
}

export function serializeStructuredData(data) {
  return JSON.stringify(data).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
}

export function escapeXml(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}

export function getBlogRss(posts, origin) {
  const items = posts.map(post => {
    const url = absoluteSiteUrl(`/blog/${post.slug}`, origin);
    const content = post.sections.map(section => `<h2>${escapeXml(section.heading)}</h2>${section.paragraphs.map(paragraph => `<p>${escapeXml(paragraph)}</p>`).join('')}${section.items?.length ? `<ul>${section.items.map(item => `<li>${escapeXml(item)}</li>`).join('')}</ul>` : ''}`).join('');
    return `<item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(url)}</link>
      <guid isPermaLink="true">${escapeXml(url)}</guid>
      <description>${escapeXml(post.excerpt)}</description>
      <pubDate>${new Date(`${post.publishedAt}T12:00:00Z`).toUTCString()}</pubDate>
      <dc:creator>${publisher}</dc:creator>
      ${post.tags.map(tag => `<category>${escapeXml(tag)}</category>`).join('')}
      <content:encoded><![CDATA[${content.replace(/\]\]>/g, ']]]]><![CDATA[>')}]]></content:encoded>
    </item>`;
  }).join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
  <channel>
    <title>Le journal de Clevr</title>
    <link>${escapeXml(absoluteSiteUrl('/blog', origin))}</link>
    <description>${escapeXml(blogDescription)}</description>
    <language>fr</language>
    <atom:link href="${escapeXml(absoluteSiteUrl('/blog/rss.xml', origin))}" rel="self" type="application/rss+xml" />
    ${items}
  </channel>
</rss>`;
}
