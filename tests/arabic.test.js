import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import test from 'node:test';
import { arabic, interfaceTexts } from '../content/ar/index.js';
import { faqGroups } from '../content/faq.js';
import { featuredCases } from '../content/featured-cases.js';
import { legalPages } from '../content/legal.js';
import { serviceDetails } from '../content/service-details.js';
import { serviceOptions, services } from '../content/services.js';
import { getPageMetadata, serviceTitles } from '../lib/page-seo.js';
import { sectors } from '../lib/portfolio.js';
import { localizePath, normalize, switchPath, translateDeep } from '../lib/translate.js';

const root = new URL('../', import.meta.url);
const files = (folder, found = []) => {
  for (const entry of readdirSync(new URL(folder, root), { withFileTypes: true })) {
    if (entry.isDirectory()) files(`${folder}${entry.name}/`, found);
    else if (/\.jsx?$/.test(entry.name)) found.push(`${folder}${entry.name}`);
  }
  return found;
};
const literals = source => [...source.matchAll(/\bt\('((?:[^'\\]|\\.)*)'/g)].map(match => match[1].replaceAll('\\n', '\n'));
// Names and codes that stay as they are in both languages.
const names = new Set(['Google Sheets', 'Nexus', 'Porto Coffee', 'Apex Luxury Recruitment', 'Melkart Junior Entreprise', 'Le Cercle Ibiza', 'Clevr Growth Agency (Clevr Agency)', '1991248T', 'contact@clevr-agency.com', '+216 28 762 120']);
const technical = new Set(['when', 'id', 'slug', 'src', 'image', 'heroVideo', 'heroImage', 'tone', 'background', 'caseStudy', 'phase', 'href', 'name', 'words', 'services', 'context']);
const isText = text => text.trim() && !/^[/#]|^https?:|^[\d,]+[KM]$|^\+?\d/.test(text);
function sentences(value, found = []) {
  if (typeof value === 'string') { if (isText(value)) found.push(value); }
  else if (Array.isArray(value)) value.forEach(item => sentences(item, found));
  else if (value && typeof value === 'object') for (const [key, item] of Object.entries(value)) if (!technical.has(key)) sentences(item, found);
  return found;
}
const missing = list => [...new Set(list.map(normalize))].filter(text => !(text in arabic) && !names.has(text));

test('every sentence written in the pages and the content has its Arabic version', () => {
  const code = [...files('components/'), ...files('app/')].filter(path => !path.startsWith('components/blog/')).flatMap(path => literals(readFileSync(new URL(path, root), 'utf8')));
  assert.ok(code.length > 250);
  assert.deepEqual(missing([...code, ...sentences([featuredCases, services, serviceOptions, serviceDetails, faqGroups, legalPages, sectors, Object.values(serviceTitles)])]), []);
});

test('the browser receives every sentence its own components need', () => {
  const client = files('components/').filter(path => !path.startsWith('components/blog/') && /^\s*'use client'/.test(readFileSync(new URL(path, root), 'utf8')));
  const needed = client.flatMap(path => literals(readFileSync(new URL(path, root), 'utf8')));
  const data = sentences([services, serviceOptions]).filter(text => text !== 'Demander un devis gratuit');
  const drawn = new Set(services.flatMap(service => service.art?.words ?? []));
  assert.deepEqual([...needed, ...data].map(normalize).filter(text => !(text in interfaceTexts) && !drawn.has(text)), []);
});

test('the highlighted end of a title is still its end in Arabic', () => {
  for (const [slug, study] of Object.entries(featuredCases)) {
    const { title, highlight } = translateDeep(arabic, study);
    assert.ok(title.endsWith(highlight), slug);
  }
});

test('each page knows its address in the other language', () => {
  assert.deepEqual(['/', '/work?filtre=mode', '/#services', '/ar/work', '/blog', '#work', 'https://wa.me/1'].map(path => localizePath(path, 'ar')),
    ['/ar', '/ar/work?filtre=mode', '/ar#services', '/ar/work', '/blog', '#work', 'https://wa.me/1']);
  for (const path of ['/', '/work', '/work/ishri']) assert.equal(switchPath(switchPath(path, 'fr'), 'ar'), path);
  assert.equal(switchPath('/blog/un-article', 'fr'), '/ar');
  const { alternates, openGraph } = getPageMetadata({ path: '/faq', locale: 'ar', title: 'Questions fréquentes | Clevr Agency', description: '' });
  assert.equal(alternates.canonical, '/ar/faq');
  assert.deepEqual(alternates.languages, { fr: '/faq', ar: '/ar/faq', 'x-default': '/faq' });
  assert.match(openGraph.title, /أسئلة/);
  assert.ok(existsSync(new URL('public/og-image-ar.jpg', root)));
});
