import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import test from 'node:test';
import { articleCovers, coverLogos, getArticleCover, getArticleShareImage, withCoverTones } from '../content/article-covers.js';

const article = extra => ({ slug: 'nouvel-article', title: 'Un sujet', category: 'Coulisses', tags: [], ...extra });

test('a new article gets a Clevr cover by itself: client logo, or the drawing of its subject', () => {
  assert.deepEqual(getArticleCover(article({ projectSlug: 'ishri', coverTone: 'clair' })), { tone: 'clair', logo: 'ishri' });
  assert.equal(getArticleCover(article({ title: 'Pourquoi vos vues ne ramènent pas de clients' })).art, 'mesure');
  assert.equal(getArticleCover(article({ title: 'Être à l’aise face caméra' })).art, 'fondateur');
  assert.equal(getArticleCover(article({ title: 'Bonjour', category: 'Divers' })).art, 'video');
  assert.equal(getArticleCover(article({ image: '/cms-media/photo.jpg' })), null);
  assert.equal(getArticleShareImage(article()), '/og-image.jpg');
  assert.equal(getArticleShareImage(article({ image: '/cms-media/photo.jpg' })), '/cms-media/photo.jpg');
});

test('backgrounds alternate, whatever the number of articles', () => {
  const tones = withCoverTones(['e', 'd', 'c', 'b', 'a'].map(slug => article({ slug }))).map(post => post.coverTone);
  assert.deepEqual(tones, ['vert', 'clair', 'vert', 'clair', 'vert']);
});

test('every logo a cover can use exists in both colours', () => {
  for (const logo of [...Object.values(coverLogos), ...Object.values(articleCovers).flatMap(cover => cover.logo ?? [])])
    for (const file of [logo, `${logo}-clair`]) assert.ok(existsSync(new URL(`../public/content/logos/${file}.svg`, import.meta.url)), file);
});
