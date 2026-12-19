import { cache } from 'react';
import { connection } from 'next/server';
import { getPublishedBlogPosts } from './cms.js';

let lastKnown = false;

// « Actualités » exists only while at least one article is published in the CMS: menu, footer,
// home page, sitemap and /blog all follow this answer. Checked on every visit, so publishing
// an article brings the whole section back without touching the code.
export const hasPublishedArticles = cache(async () => {
  await connection();
  try { lastKnown = (await getPublishedBlogPosts()).length > 0; }
  catch (error) { console.error('Articles unavailable, keeping the last known menu:', error.message); }
  return lastKnown;
});
