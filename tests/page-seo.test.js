import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { featuredCases } from '../content/featured-cases.js';
import { legalLinks, legalPages } from '../content/legal.js';
import { services } from '../content/services.js';
import { getPageMetadata, getProjectShareImage, getProjectTitle, getServiceShareImage, serviceTitles } from '../lib/page-seo.js';
import { getProject } from '../lib/projects.js';
import { getAgencyGraph } from '../lib/structured-data.js';

const exists = path => existsSync(new URL(`../public${path}`, import.meta.url));

test('every service and project has a short title and its own share image', () => {
  for (const { id } of services) {
    assert.ok(serviceTitles[id]?.length <= 60, id);
    assert.ok(exists(getServiceShareImage(id)), id);
  }
  for (const [slug, study] of Object.entries(featuredCases)) {
    assert.ok(getProjectTitle(getProject(slug).name, study.kind).length <= 60, slug);
    assert.ok(exists(getProjectShareImage(slug)), slug);
  }
});

test('a page declares the same address to Google and to social networks', () => {
  const metadata = getPageMetadata({ path: '/faq', title: 'FAQ', description: 'Réponses' });
  assert.equal(metadata.alternates.canonical, '/faq');
  assert.equal(metadata.openGraph.url, '/faq');
  assert.equal(metadata.openGraph.title, 'FAQ');
});

test('the footer links to every legal page, and no street address is published', () => {
  assert.deepEqual(legalLinks.map(([href]) => href).sort(), Object.keys(legalPages).sort());
  assert.doesNotMatch(JSON.stringify([getAgencyGraph('https://example.test'), legalPages]), /streetAddress|\bRue\b/);
});
