import { blogPosts } from '../content/blog/posts.js';

export { blogPosts };

export function getBlogPost(slug) {
  return blogPosts.find(post => post.slug === slug) ?? null;
}
