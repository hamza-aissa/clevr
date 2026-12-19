import assert from 'node:assert/strict';
import test from 'node:test';
import { createContactHandler } from '../lib/contact.js';
import { MAX_TOKEN_AGE, createFormGuard, createRateLimiter, issueFormToken, validFormToken, visitorKey } from '../lib/form-guard.js';

const env = { CMS_SERVICE_KEY: 'test-key', CMS_INTERNAL_URL: 'http://cms', SITE_URL: 'https://clevr.example' };
const start = 1_800_000_000_000;

test('tokens must be signed, old enough and not expired', () => {
  const token = issueFormToken({ env, now: start });
  assert.equal(validFormToken(token, { env, now: start + 100 }), false);
  assert.equal(validFormToken(token, { env, now: start + 3000 }), true);
  assert.equal(validFormToken(token, { env, now: start + MAX_TOKEN_AGE + 10000 }), false);
  assert.equal(validFormToken(token, { env: { CMS_SERVICE_KEY: 'other' }, now: start + 3000 }), false);
  for (const forged of [undefined, null, {}, '', `${start}.${'0'.repeat(64)}`, token.replace(String(start), String(start - 5000))]) {
    assert.equal(validFormToken(forged, { env, now: start + 3000 }), false);
  }
});

test('visitors are identified by the proxy, IPv6 by network', () => {
  assert.equal(visitorKey(new Headers({ 'cf-connecting-ip': '203.0.113.7', 'x-forwarded-for': '10.0.0.1' })), '203.0.113.7');
  assert.equal(visitorKey(new Headers({ 'x-forwarded-for': '1.1.1.1, 198.51.100.4' })), '198.51.100.4');
  assert.equal(visitorKey(new Headers({ 'cf-connecting-ip': '2001:db8:1:2::a' })), visitorKey(new Headers({ 'cf-connecting-ip': '2001:0db8:1:2:ffff:1:2:3' })));
  assert.notEqual(visitorKey(new Headers({ 'cf-connecting-ip': '2001:db8:1:2::a' })), visitorKey(new Headers({ 'cf-connecting-ip': '2001:db8:1:3::a' })));
  assert.equal(visitorKey(new Headers()), 'unknown');
});

test('limits are per visitor and per form, then expire', () => {
  const take = createRateLimiter({ limits: { contact: 2, newsletter: 1 }, windowMs: 1000 });
  assert.equal(take('contact', 'a', start), 0);
  assert.equal(take('contact', 'a', start + 100), 0);
  assert.equal(take('contact', 'a', start + 200), 1);
  assert.equal(take('contact', 'b', start + 200), 0);
  assert.equal(take('newsletter', 'a', start + 200), 0);
  assert.equal(take('contact', 'a', start + 1001), 0);
});

test('the contact route saves nothing for bots or floods', async () => {
  let saved = 0, now = start + 3000;
  const guard = createFormGuard('contact', { env, clock: () => now });
  const handler = createContactHandler({ env, guard, persist: async () => { saved += 1; } });
  const post = (formToken, ip = '203.0.113.7') => handler(new Request('https://clevr.example/api/contact', {
    method: 'POST', headers: { origin: 'https://clevr.example', 'content-type': 'application/json', 'cf-connecting-ip': ip },
    body: JSON.stringify({ name: 'Test', email: 'client@example.com', phone: '+216 20 000 000', message: 'Bonjour', formToken }),
  }));
  assert.equal((await post()).status, 400);
  assert.equal(saved, 0);
  const token = issueFormToken({ env, now: start });
  for (let i = 0; i < 5; i++) assert.equal((await post(token)).status, 202);
  const blocked = await post(token);
  assert.equal(blocked.status, 429);
  assert.ok(Number(blocked.headers.get('retry-after')) > 0);
  assert.equal(saved, 5);
  assert.equal((await post(token, '198.51.100.4')).status, 202);
});
