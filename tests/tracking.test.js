import assert from 'node:assert/strict';
import test from 'node:test';
import { legalApplies, tracking, tracksVisits } from '../content/tracking.js';
import { track } from '../lib/track.js';

test('audience identifiers have the expected shape, and the legal pages follow them', () => {
  assert.match(tracking.ga4, /^(G-[A-Z0-9]{6,12})?$/);
  assert.match(tracking.metaPixel, /^\d{0,20}$/);
  assert.equal(tracksVisits({ ga4: '', metaPixel: '' }), false);
  const google = { ga4: 'G-TEST1234', metaPixel: '' };
  assert.deepEqual(['tracking', 'noTracking', 'ga4', 'metaPixel', undefined].map(when => legalApplies(when, google)), [true, false, true, false, true]);
});

test('nothing is sent before the visitor accepts, then only to the loaded tools', () => {
  assert.doesNotThrow(() => track('generate_lead'));
  const calls = [];
  globalThis.window = {};
  track('contact', { method: 'whatsapp' });
  window.gtag = (...args) => calls.push(['google', ...args]);
  window.fbq = (...args) => calls.push(['meta', ...args]);
  track('contact', { method: 'whatsapp' });
  delete globalThis.window;
  assert.deepEqual(calls, [['google', 'event', 'contact', { method: 'whatsapp' }], ['meta', 'track', 'Contact', { method: 'whatsapp' }]]);
});
