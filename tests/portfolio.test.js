import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { projects } from '../lib/projects.js';
import { justify } from '../lib/justified-rows.js';
import { getPortfolio, sectors } from '../lib/portfolio.js';
import { featuredCases, getStudy, pinnedCases } from '../content/featured-cases.js';
import { favoritePhotos, favoriteVideos } from '../content/favorites.js';
import { serviceDetails } from '../content/service-details.js';
import { getService } from '../content/services.js';

const listed = projects.filter(project => project.listing && project.slug !== 'archinest');
const portfolio = getPortfolio(listed);

test('every listed project belongs to a known line of business', () => {
  for (const entry of portfolio.entries) assert.ok(entry.sectors.length && entry.sectors.every(id => sectors.some(sector => sector.id === id)), entry.slug);
  const inSector = id => portfolio.entries.filter(entry => entry.sectors.includes(id)).map(entry => entry.slug);
  assert.deepEqual(inSector('startups').sort(), ['archigora', 'ishri']);
  assert.ok(inSector('cafes-restaurants').includes('darkafe') && inSector('cafes-restaurants').includes('porto'));
  assert.ok(inSector('commerces-services').includes('darkafe'));
  assert.deepEqual(inSector('immobilier'), ['first-step-immobiliere']);
});

test('a line of business chosen in the CMS wins over the default one', () => {
  const [entry] = getPortfolio([{ ...listed.find(project => project.slug === 'porto'), sector: ['mode', 'startups'] }]).entries;
  assert.deepEqual(entry.sectors, ['mode', 'startups']);
});

test('photo shoots exclude app screens and documents, and websites list Le Scandinave', () => {
  assert.ok(portfolio.videos.length > 20 && portfolio.videos.every(item => item.type === 'video'));
  assert.ok(portfolio.photos.length > 10 && portfolio.photos.every(item => !/nexus|le-cercle/.test(item.src)));
  assert.deepEqual(portfolio.websites.map(entry => entry.slug), ['le-scandinave']);
});

test('case studies and service galleries only use existing files, projects and services', () => {
  const media = new Set(portfolio.entries.flatMap(entry => entry.media.map(item => item.src)));
  for (const [slug, study] of Object.entries(featuredCases)) {
    assert.ok(listed.some(project => project.slug === slug));
    if (study.image) assert.ok((study.heroPhoto ? existsSync(`public${study.heroPhoto.src}`) : media.has(study.heroVideo ?? study.heroImage)) && existsSync(`public${study.image}`), slug);
    assert.ok(study.title.endsWith(study.highlight));
    assert.ok(study.services.every(getService));
    if (study.results.length) assert.ok(study.resultsSource, `${slug}: published figures need a source`);
  }
  for (const [id, detail] of Object.entries(serviceDetails)) {
    for (const src of detail.work) assert.ok(media.has(src), `${id}: ${src}`);
    if (detail.caseStudy) assert.ok(featuredCases[detail.caseStudy]);
  }
});

test('favourites exist, open the galleries in their order, and three cases are pinned', () => {
  assert.deepEqual(portfolio.videos.slice(0, favoriteVideos.length).map(item => item.src), favoriteVideos);
  assert.deepEqual(portfolio.photos.slice(0, favoritePhotos.length).map(item => item.src), favoritePhotos);
  assert.equal(pinnedCases.length, 3);
  assert.ok(pinnedCases.every(slug => featuredCases[slug]));
});

test('every image, video and cover of every project is on disk', () => {
  for (const entry of portfolio.entries) for (const item of entry.media) {
    assert.ok(existsSync(`public${item.src}`), item.src);
    if (item.poster) assert.ok(existsSync(`public${item.poster}`), item.poster);
  }
});

test('every listed project has its own full page, and a CMS-only project still gets one', () => {
  for (const project of listed) assert.ok(featuredCases[project.slug], project.slug);
  const study = getStudy({ slug: 'nouveau', name: 'Nouveau', headline: 'Un titre.', summary: 'Un résumé.', tags: ['Réalisé'], cmsStory: { approachRows: [{ body: 'Une étape.' }] } });
  assert.equal(study.title, 'Un titre.');
  assert.equal(study.work.length, 1);
});

test('galleries fill every row: ten reels make two rows of five, mixed photos stay flush', () => {
  const reels = justify(Array.from({ length: 10 }, (_, i) => ({ src: String(i), type: 'video', width: 720, height: 1280 })));
  assert.ok(reels.every(entry => entry.desktop.gaps === 4 && Math.abs(entry.desktop.share - .2) < 1e-9));
  const mixed = justify([1.5, .67, .67, 1.5, 1, .67, 1.5, 1.5].map((ratio, i) => ({ src: String(i), type: 'image', width: ratio * 1000, height: 1000 })));
  for (const size of ['desktop', 'phone']) {
    for (let i = 0; i < mixed.length;) {
      const row = mixed.slice(i, i += mixed[i][size].gaps + 1);
      assert.ok(Math.abs(row.reduce((sum, entry) => sum + entry[size].share, 0) - 1) < 1e-9);
    }
  }
});

test('every favourite video has its light excerpt for the moving cards', () => {
  for (const src of favoriteVideos) assert.ok(existsSync(`public${src.replace(/\.mp4$/, '-apercu.mp4')}`), src);
});
