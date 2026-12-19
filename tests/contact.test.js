import assert from 'node:assert/strict';
import test from 'node:test';
import { contactDeliveryEnabled, createContactHandler, getLeadWhatsapp } from '../lib/contact.js';

const env = { RESEND_API_KEY: 'test-key', CONTACT_FROM_EMAIL: 'Clevr <contact@example.com>', CONTACT_TO_EMAIL: 'inquiries@example.com' };
const details = { name: 'Test client', email: 'client@example.com', message: 'Un projet de film pour notre entreprise.', businessWebsite: 'https://example.com', phone: '+216 20 000 000' };
function request(body = details, origin = 'https://clevr.example') {
  return new Request('https://clevr.example/api/contact', { method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify(body) });
}

test('delivery requires every server-side setting', () => {
  assert.equal(contactDeliveryEnabled({}), false);
  assert.equal(contactDeliveryEnabled({ RESEND_API_KEY: 'test' }), false);
  assert.equal(contactDeliveryEnabled(env), true);
});

test('valid inquiries go only to the configured recipient, with visitor reply-to', async () => {
  let sent;
  const handler = createContactHandler({ env, send: async (url, options) => {
    assert.equal(url, 'https://api.resend.com/emails');
    sent = JSON.parse(options.body);
    return Response.json({ id: 'test-message-id' });
  } });
  const response = await handler(request({ ...details, to: 'attacker@example.com' }));
  assert.equal(response.status, 200);
  assert.deepEqual(sent.to, ['inquiries@example.com']);
  assert.equal(sent.reply_to, details.email);
  assert.ok(sent.text.includes(details.message));
  assert.deepEqual(await response.json(), { ok: true });
});

test('invalid input, spam and oversized bodies never call the provider', async () => {
  const handler = createContactHandler({ env, send: () => { throw new Error('must not send'); } });
  for (const body of [null, [], {}, { ...details, name: ' ' }, { ...details, name: 'Client\r\nBcc: other' }, { ...details, email: 'invalid' }, { ...details, phone: '' }, { ...details, phone: undefined }, { ...details, message: 'a'.repeat(5001) }, { ...details, businessWebsite: 'javascript:alert(1)' }, { ...details, companyFax: 'bot' }]) {
    assert.equal((await handler(request(body))).status, 400);
  }
  assert.equal((await handler(request({ ...details, message: 'é'.repeat(20000) }))).status, 413);
  assert.equal((await handler(request(details, 'https://other.example'))).status, 403);
});

test('unconfigured, rejected and interrupted delivery cannot report success', async () => {
  assert.equal((await createContactHandler({ env: {} })(request())).status, 503);
  for (const send of [async () => Response.json({ error: 'private provider error' }, { status: 429 }), async () => Response.json({}), async () => { throw new Error('timeout'); }]) {
    const response = await createContactHandler({ env, send })(request());
    assert.equal(response.status, 502);
    assert.ok(!(await response.text()).includes('private provider error'));
  }
});

test('service inquiries preserve the selected need and reject unknown service values', async () => {
  const sent = [];
  const handler = createContactHandler({ env, send: async (url, options) => {
    sent.push(JSON.parse(options.body));
    return Response.json({ id: 'service-inquiry' });
  } });
  for (const [service, label] of [['strategie', 'Stratégie'], ['accompagnement', 'Accompagnement complet'], ['', 'À définir ensemble']]) {
    assert.equal((await handler(request({ ...details, service }))).status, 200);
    assert.ok(sent.at(-1).text.includes(`Besoin : ${label}\n`));
  }
  for (const service of ['unknown', 'strategie\nBcc: other', {}, null]) {
    assert.equal((await handler(request({ ...details, service }))).status, 400);
  }
  assert.equal(sent.length, 3);
});

test('the website field accepts a site without https or a social account, and stays one line', async () => {
  const sent = [];
  const handler = createContactHandler({ env, send: async (url, options) => {
    sent.push(JSON.parse(options.body));
    return Response.json({ id: 'presence' });
  } });
  for (const value of ['monsite.com', 'http://monsite.com', '@clevr.agency', 'Café Porto sur Facebook', 'https://www.instagram.com/clevr.agency/', ' monsite.tn ']) {
    assert.equal((await handler(request({ ...details, businessWebsite: value }))).status, 200, value);
    assert.ok(sent.at(-1).text.includes(`Site ou réseaux : ${value.trim()}\n`));
  }
  for (const value of ['javascript:alert(1)', ' data:text/html,x', 'monsite.com\r\nBcc: other', 'a'.repeat(301), {}, 12]) {
    assert.equal((await handler(request({ ...details, businessWebsite: value }))).status, 400);
  }
});

test('the number is required, the source optional, both checked and included in the email', async () => {
  let sent;
  const handler = createContactHandler({ env, send: async (_url, options) => { sent = JSON.parse(options.body); return Response.json({ id: 'phone-inquiry' }); } });
  assert.equal((await handler(request({ ...details, phone: ' +216 28-762.120 ', source: 'Instagram' }))).status, 200);
  assert.match(sent.text, /Téléphone : \+216 28-762\.120\n/);
  assert.match(sent.text, /Nous a connus par : Instagram\n/);
  for (const extra of [{ phone: 'appelez-moi' }, { phone: '123' }, { phone: '(((  )))--' }, { phone: '1234567' }, { phone: '28762120\nBcc: x' }, { phone: {} }, { source: 'Inconnu' }, { source: null }]) {
    assert.equal((await handler(request({ ...details, ...extra }))).status, 400, JSON.stringify(extra));
  }
});

test('a name and a number are enough, with a WhatsApp link to answer', async () => {
  let saved, sent;
  const quick = { name: 'Sami', phone: '28 762 120' };
  assert.equal((await createContactHandler({ env, persist: async value => { saved = value; } })(request(quick))).status, 202);
  assert.deepEqual([saved.phone, saved.email, saved.message], ['28 762 120', '', 'Sans message : à rappeler.']);
  assert.equal((await createContactHandler({ env, send: async (_url, options) => { sent = JSON.parse(options.body); return Response.json({ id: 'quick' }); } })(request(quick))).status, 200);
  assert.ok(!('reply_to' in sent));
  assert.match(sent.text, /WhatsApp : https:\/\/wa\.me\/21628762120\n/);
  assert.equal(getLeadWhatsapp('0033 6 12 34 56 78'), 'https://wa.me/33612345678');
});
