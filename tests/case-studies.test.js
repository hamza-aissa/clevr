import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync } from 'node:fs';
import { projects, getProject } from '../lib/projects.js';
import { getCaseStudy } from '../lib/case-studies.js';
import { projectMediaDimensions } from '../content/project-media-dimensions.js';

test('every project has a case-study path without repeating its opening story', () => {
  const original = JSON.stringify(projects);
  for (const project of projects) {
    const story = getCaseStudy(project);
    assert.ok(story.intro);
    assert.ok(story.challenge.paragraphs.length);
    assert.ok(story.cta.label);
    assert.ok(!story.approach.includes(project.summary), `${project.slug} repeats its introduction`);
    assert.equal(new URL(story.inquiryHref, 'https://clevr.example').searchParams.get('project'), project.slug);
    if (story.hero) assert.ok(project.sections.some(section => section.items?.some(item => item.src === story.hero.src)));
  }
  assert.equal(JSON.stringify(projects), original, 'Rendering a case study must not mutate the shared project data');
});

test('every project has a selected narrative, a takeaway and a relevant contact invitation', () => {
  for (const project of projects) {
    const story = getCaseStudy(project);
    assert.ok(story.decisions.length >= 2, `${project.slug} needs an explanation of its choices`);
    assert.ok(story.takeaway.delivered, `${project.slug} needs a concrete takeaway`);
    assert.notEqual(story.cta.title, 'Vous avez un projet à construire ?', project.slug);
  }
  assert.match(getCaseStudy(getProject('electroshop')).takeaway.status, /Préparation/);
  assert.match(getCaseStudy(getProject('melkart')).takeaway.status, /préparation/);
  assert.match(getCaseStudy(getProject('forum-orientation-oit')).takeaway.note, /personnelle/);
  assert.match(getCaseStudy(getProject('le-cercle-ibiza')).challenge.paragraphs.join(' '), /stratégie et la direction créative/);
});

test('Nexus retains every screen with distinct descriptions after curation', () => {
  const section = getProject('clevr-nexus-prototype').sections.find(section => section.type === 'deliverables');
  const screens = [...section.items, ...section.more.items];
  assert.equal(section.items.length, 2);
  assert.equal(screens.length, 5);
  assert.equal(new Set(screens.map(item => item.src)).size, 5);
  assert.equal(new Set(screens.map(item => item.alt)).size, 5);
  assert.equal(new Set(screens.map(item => item.caption)).size, 5);
});

test('case-study image sizes refer to real assets with usable dimensions', () => {
  for (const [source, dimensions] of Object.entries(projectMediaDimensions)) {
    assert.ok(existsSync(new URL(`../public${source}`, import.meta.url)), source);
    assert.ok(dimensions.width > 0 && dimensions.height > 0, source);
  }
});

test('the Landalucci pilot connects its decisions to existing film stills and preserves scope', () => {
  const story = getCaseStudy(getProject('landalucci'));
  assert.equal(story.hero.type, 'video');
  assert.equal(story.decisions.length, 2);
  for (const decision of story.decisions) {
    assert.ok(decision.body);
    assert.ok(projectMediaDimensions[decision.image.src]);
  }
  assert.match(story.takeaway.note, /ne sont pas documentés/);
});

test('draft results stay explicitly provisional and match each project’s work', () => {
  for (const project of projects) {
    const { results } = getCaseStudy(project);
    assert.equal(results.isPlaceholder, true, project.slug);
    assert.equal(results.period, null, 'Draft figures must not imply a real measurement period');
    assert.equal(results.source, null, 'Draft figures must not imply a verified source');
    assert.equal(results.metrics.length, 3, project.slug);
    for (const metric of results.metrics) assert.ok(metric.value && metric.label && metric.detail);
  }
  assert.match(getCaseStudy(getProject('clevr-nexus-prototype')).results.metrics[0].label, /semaine/);
  assert.match(getCaseStudy(getProject('melkart')).results.metrics[0].label, /formés/);
  assert.match(getCaseStudy(getProject('landalucci')).results.metrics[0].label, /Vues/);
});
