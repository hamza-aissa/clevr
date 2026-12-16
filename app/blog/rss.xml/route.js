import { blogPosts } from '../../../lib/blog.js';
import { getBlogRss } from '../../../lib/blog-seo.js';
import { getSiteOrigin } from '../../../lib/site-url.js';

export function GET(request) {
  const origin = getSiteOrigin() ?? new URL(request.url).origin;
  return new Response(getBlogRss(blogPosts, origin), {
    headers: { 'Content-Type': 'application/rss+xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
