import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { blogPosts, blogCategories, getTopicId, getRelatedBlogPosts } from '../lib/blog.js';
import { getProject } from '../lib/projects.js';
import { getService } from '../content/services.js';

test('published blog metadata resolves real covers, dates, categories and project references', () => {
  assert.equal(new Set(blogPosts.map(post => post.slug)).size, blogPosts.length, 'article URLs must be unique');
  for (const post of blogPosts) {
    assert.ok(existsSync(new URL(`../public${post.image}`, import.meta.url)), `${post.slug} cover must exist`);
    assert.ok(Number.isFinite(Date.parse(post.publishedAt)), `${post.slug} needs a valid publication date`);
    assert.ok(blogCategories.some(category => category.id === post.categoryId));
    assert.ok(post.tags.length > 0 && post.tags.every(tag => getTopicId(tag).length > 0));
    assert.ok(post.readingMinutes >= 1);
    if (post.projectSlug) assert.ok(getProject(post.projectSlug), `${post.slug} project link must resolve`);
    else {
      assert.ok(post.image.startsWith('/content/blog/stock/'), `${post.slug} general article needs its own stock cover`);
      assert.ok(post.imageCredit?.name, `${post.slug} needs a photo credit`);
      assert.equal(new URL(post.imageCredit.url).protocol, 'https:');
      assert.equal(new URL(post.imageCredit.licenseUrl).protocol, 'https:');
    }
    for (const serviceId of post.serviceIds ?? []) assert.ok(getService(serviceId), `${post.slug} service link must resolve`);
    for (const source of post.sources ?? []) assert.equal(new URL(source.href).protocol, 'https:', `${post.slug} source needs a valid HTTPS URL`);
  }
});

test('related article recommendations never point back to the current article or repeat one', () => {
  for (const post of blogPosts) {
    const related = getRelatedBlogPosts(post);
    assert.equal(new Set(related.map(item => item.slug)).size, related.length);
    assert.ok(related.every(item => item.slug !== post.slug && blogPosts.includes(item)));
  }
});
