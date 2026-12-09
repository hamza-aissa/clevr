import assert from 'node:assert/strict';
import test from 'node:test';
import { blogPosts, getBlogPost } from '../lib/blog.js';
import { projects, getProject } from '../lib/projects.js';

test('every project resolves to structured content with metadata', () => {
  const slugs = projects.map(project => project.slug);
  assert.ok(slugs.length > 1);
  assert.equal(new Set(slugs).size, slugs.length);

  for (const slug of slugs) {
    const project = getProject(slug);
    assert.ok(project, `${slug} should resolve`);
    assert.ok(project.metadata.title, `${slug} should have a title`);
    assert.ok(project.metadata.description, `${slug} should have a description`);
    assert.ok(project.paragraphs.length > 0, `${slug} should contain its project story`);
  }
});

test('project lookup preserves case-study media', () => {
  const project = getProject('apex');
  const videos = project.sections.flatMap(section => section.items ?? []);
  assert.equal(project.name, 'Apex Luxury Recruitment');
  assert.ok(videos.some(item => item.src.endsWith('/final-apex-expo.mp4')));
  assert.equal(getProject('missing-project'), null);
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
