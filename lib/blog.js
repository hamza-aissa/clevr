import { blogPosts as posts } from '../content/blog/posts.js';

export function getTopicId(label) {
  return label.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export function getReadingMinutes(post) {
  const text = [post.title, post.excerpt, ...post.sections.flatMap(section => [section.heading, ...section.paragraphs, ...(section.items ?? [])])].join(' ');
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200));
}

export function formatBlogDate(date) {
  return new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));
}

export const blogPosts = posts.map(post => ({ ...post, categoryId: getTopicId(post.category), readingMinutes: getReadingMinutes(post) }));
export const blogCategories = [...new Map(blogPosts.map(post => [post.categoryId, { id: post.categoryId, label: post.category }])).values()];

export function getRelatedBlogPosts(post, posts = blogPosts) {
  return posts.filter(item => item.slug !== post.slug).sort((a, b) =>
    b.tags.filter(tag => post.tags.includes(tag)).length - a.tags.filter(tag => post.tags.includes(tag)).length
  ).slice(0, 3);
}

export function getBlogPost(slug) {
  return blogPosts.find(post => post.slug === slug) ?? null;
}
