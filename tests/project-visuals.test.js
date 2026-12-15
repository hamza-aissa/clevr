import assert from 'node:assert/strict';
import test from 'node:test';
import { existsSync } from 'node:fs';
import { projects, getProject } from '../lib/projects.js';
import { getProjectVisual } from '../content/project-visuals.js';

const assetExists = src => existsSync(new URL(`../public${src}`, import.meta.url));

test('all visual stories resolve their media and covers to real local assets', () => {
  for (const project of projects) {
    const before = JSON.stringify(project);
    const visual = getProjectVisual(project);
    assert.ok(visual, project.slug);
    assert.ok(visual.slides.length >= 2, project.slug);
    assert.equal(new Set(visual.slides.map(slide => slide.label)).size, visual.slides.length);
    for (const slide of visual.slides) {
      if (slide.match) {
        assert.ok(slide.media, `${project.slug}: ${slide.match} must resolve`);
        assert.ok(assetExists(slide.media.src), slide.media.src);
        if (slide.media.type === 'video') assert.ok(assetExists(slide.media.poster), slide.media.poster);
      } else {
        assert.ok(slide.words.length >= 3, `${project.slug}: diagram requires a meaningful path`);
      }
    }
    for (const frame of visual.frames) assert.ok(assetExists(frame), frame);
    assert.equal(JSON.stringify(project), before, 'Visual curation must not alter the source project');
  }
});

test('visual treatments distinguish strategy, application screens and completed creative work', () => {
  assert.equal(getProjectVisual(getProject('electroshop')).kind, 'scripts');
  assert.ok(getProjectVisual(getProject('electroshop')).slides.every(slide => !slide.media));
  assert.equal(getProjectVisual(getProject('archigora')).kind, 'audience');
  assert.deepEqual(getProjectVisual(getProject('archinest')), getProjectVisual(getProject('archigora')));
  assert.equal(getProjectVisual(getProject('clevr-nexus-prototype')).kind, 'screens');
  assert.ok(getProjectVisual(getProject('clevr-nexus-prototype')).slides.every(slide => slide.media.type === 'image'));
  assert.equal(getProjectVisual(getProject('laffa')).slides.length, 3);
  assert.ok(getProjectVisual(getProject('laffa')).slides.every(slide => slide.media.type === 'video'));
});
