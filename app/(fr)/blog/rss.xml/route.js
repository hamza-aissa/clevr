import { getPublishedBlogPosts } from '../../../../lib/cms.js';
import { getBlogRss } from '../../../../lib/blog-seo.js';
import { getSiteOrigin } from '../../../../lib/site-url.js';

export async function GET(request) {
  const blogPosts = await getPublishedBlogPosts();
  if (!blogPosts.length) return new Response('Not found', { status: 404 });
  const origin = getSiteOrigin() ?? new URL(request.url).origin;
  return new Response(getBlogRss(blogPosts, origin), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
