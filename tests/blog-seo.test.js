import assert from 'node:assert/strict';
import test from 'node:test';
import { blogPosts } from '../lib/blog.js';
import { getArticleSeoTitle, getBlogArticleMetadata, getBlogRss, getBlogStructuredData, serializeStructuredData } from '../lib/blog-seo.js';
import { getSiteOrigin } from '../lib/site-url.js';

test('SEO origins require an intentional production domain and never guess one', () => {
  assert.equal(getSiteOrigin({ NODE_ENV: 'development' }), 'http://localhost:3000');
  assert.equal(getSiteOrigin({ NODE_ENV: 'production' }), undefined);
  assert.equal(getSiteOrigin({ NODE_ENV: 'production', SITE_URL: 'https://example.test/path/' }), 'https://example.test');
  assert.equal(getSiteOrigin({ NODE_ENV: 'production', VERCEL_PROJECT_PRODUCTION_URL: 'production.example.test' }), 'https://production.example.test');
  assert.throws(() => getSiteOrigin({ SITE_URL: 'javascript:alert(1)' }), /HTTP or HTTPS/);
  assert.throws(() => getSiteOrigin({ SITE_URL: 'https://user:password@example.test' }), /without credentials/);
});

test('every article has one absolute canonical and matching structured publication data', () => {
  for (const post of blogPosts) {
    const metadata = getBlogArticleMetadata(post, 'https://example.test');
    const data = getBlogStructuredData(post, 'https://example.test');
    assert.equal(metadata.alternates.canonical, `https://example.test/blog/${post.slug}`);
    assert.equal(metadata.openGraph.url, metadata.alternates.canonical);
    assert.equal(data['@graph'][0].mainEntityOfPage['@id'], metadata.alternates.canonical);
    assert.equal(data['@graph'][0].datePublished, post.publishedAt);
    assert.equal(data['@graph'][0].author.name, 'Clevr Agency');
    assert.equal(data['@graph'][1].itemListElement.at(-1).item, metadata.alternates.canonical);
    assert.ok(metadata.openGraph.images[0].url.startsWith('https://example.test/'));
  }
});

test('article JSON-LD cannot terminate its script element through authored content', () => {
  const title = '</script><script>alert("x")</script>\u2028';
  const data = getBlogStructuredData({ ...blogPosts[0], title }, 'https://example.test');
  const serialized = serializeStructuredData(data);
  assert.ok(!serialized.includes('<'));
  assert.ok(!serialized.includes('\u2028'));
  assert.equal(JSON.parse(serialized)['@graph'][0].headline, title);
});

test('RSS escapes metadata and body text while retaining full article content', () => {
  const post = { ...blogPosts[0], title: 'Une idée & <un message>', excerpt: 'A & B', sections: [{ heading: 'A < B', paragraphs: ['Un texte & des « idées ».'], items: ['Une action & sa suite.'] }] };
  const rss = getBlogRss([post], 'https://example.test');
  assert.ok(rss.includes('<title>Une idée &amp; &lt;un message&gt;</title>'));
  assert.ok(rss.includes('<h2>A &lt; B</h2><p>Un texte &amp; des « idées ».</p>'));
  assert.ok(rss.includes('<ul><li>Une action &amp; sa suite.</li></ul>'));
  assert.ok(rss.includes('application/rss+xml'));
  assert.ok(rss.includes(`<link>https://example.test/blog/${post.slug}</link>`));
  assert.ok(!rss.includes('Invalid Date'));
});

test('article titles stay under the length Google cuts, when they can be shortened', () => {
  assert.equal(getArticleSeoTitle('Prolonger une prise de parole.'), 'Prolonger une prise de parole | Clevr Agency');
  assert.equal(getArticleSeoTitle('Stratégie de contenu pour PME : relier vos publications à vos objectifs.'), 'Stratégie de contenu pour PME | Clevr Agency');
  assert.equal(getArticleSeoTitle('Décliner une vidéo en contenus utiles pour votre entreprise.'), 'Décliner une vidéo en contenus utiles pour votre entreprise');
});
