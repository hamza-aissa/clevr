import { getPublishedBlogPosts } from '../../../lib/cms.js';
import { getBlogRss } from '../../../lib/blog-seo.js';
import { getSiteOrigin } from '../../../lib/site-url.js';

export async function GET(request) {
  const blogPosts = await getPublishedBlogPosts();
  const origin = getSiteOrigin() ?? new URL(request.url).origin;
  return new Response(getBlogRss(blogPosts, origin), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'no-store' },
  });
}
