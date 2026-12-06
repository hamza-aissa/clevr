import assert from 'node:assert/strict';
import test from 'node:test';
import { blogPosts, getBlogPost } from '../lib/blog-posts.js';
import { getLegacyPage, getLegacyRoutes } from '../lib/legacy-pages.js';

test('every legacy route resolves to a page with metadata and body content', () => {
  const routes = getLegacyRoutes();

  assert.ok(routes.length > 1);
  assert.equal(new Set(routes).size, routes.length);

  for (const route of routes) {
    const page = getLegacyPage(route);

    assert.ok(page, `${route} should resolve`);
    assert.ok(page.title, `${route} should have a title`);
    assert.ok(page.description, `${route} should have a description`);
    assert.ok(page.body.includes('<main'), `${route} should contain its page body`);
  }
});

test('project URL entries load their case-study source and use the project footer', () => {
  const page = getLegacyPage('project-apex.html');

  assert.equal(page.footerVariant, 'project');
  assert.match(page.body, /case-page/);
  assert.match(page.body, /final-apex-expo\.mp4/);
});

test('blog posts have unique slugs, article sections, and detail lookup', () => {
  const slugs = blogPosts.map(post => post.slug);

  assert.ok(slugs.length > 0);
  assert.equal(new Set(slugs).size, slugs.length);

  for (const post of blogPosts) {
    assert.ok(post.title);
    assert.ok(post.excerpt);
    assert.ok(post.sections.length > 0);
    assert.ok(post.sections.every(section => section.paragraphs.length > 0));
    assert.equal(getBlogPost(post.slug), post);
  }

  assert.equal(getBlogPost('missing-post'), null);
});
