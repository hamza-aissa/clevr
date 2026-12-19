import { getServiceOption } from '../content/services.js';
import { contactSources } from '../content/contact-sources.js';

export function contactDeliveryEnabled(env = process.env) {
  return Boolean((env.CMS_INTERNAL_URL && env.CMS_SERVICE_KEY) || (env.RESEND_API_KEY && env.CONTACT_FROM_EMAIL && env.CONTACT_TO_EMAIL));
}

function validate(input) {
  if (!input || typeof input !== 'object' || Array.isArray(input)) return null;
  // The form asks for a number; the email and the message are optional.
  const { name, email = '', message = '', businessWebsite = '', service = '', phone = '', source = '' } = input;
  if (typeof service !== 'string' || (service && !getServiceOption(service))) return null;
  if (typeof name !== 'string' || !name.trim() || name.length > 120 || /[\r\n]/.test(name)) return null;
  if (typeof email !== 'string' || email.length > 254 || (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))) return null;
  if (typeof message !== 'string' || message.length > 5000) return null;
  // Free text: a website with or without https://, an @account, a page name…
  // Only http(s) is accepted when a scheme is written, and never a line break.
  if (typeof businessWebsite !== 'string' || businessWebsite.length > 300 || /[\u0000-\u001f\u007f]/.test(businessWebsite)) return null;
  if (/^\s*(javascript|data|vbscript|file|blob)\s*:/i.test(businessWebsite)) return null;
  // International or local numbers, typed with spaces, dots, dashes or brackets.
  if (typeof phone !== 'string' || !/^[+\d ().-]{8,30}$/.test(phone.trim()) || phone.replace(/\D/g, '').length < 8) return null;
  if (typeof source !== 'string' || (source && !contactSources.includes(source))) return null;
  return { name: name.trim(), email: email.trim(), message: message.trim() || 'Sans message : à rappeler.', businessWebsite: businessWebsite.trim(), service: getServiceOption(service)?.id || '', phone: phone.trim(), source };
}

// One tap to answer from the notification email. Eight digits are a Tunisian number.
export function getLeadWhatsapp(phone) {
  const digits = phone.replace(/\D/g, '').replace(/^00/, '');
  return `https://wa.me/${digits.length === 8 ? `216${digits}` : digits}`;
}

// Dependencies are injectable so delivery and failure handling can be tested
// without transmitting any real inquiry or needing production credentials.
export function createContactHandler({ env = process.env, send = fetch, persist = null, guard = null } = {}) {
  return async function POST(request) {
    const reply = (body, status) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
    if (request.headers.get('origin') !== (env.SITE_URL ? new URL(env.SITE_URL).origin : new URL(request.url).origin)) return reply({ error: 'Forbidden' }, 403);
    if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({ error: 'JSON required' }, 415);
    let input;
    try {
      // Bound the streamed payload rather than trusting Content-Length.
      const reader = request.body?.getReader();
      if (!reader) return reply({ error: 'Empty request' }, 400);
      const chunks = [];
      let size = 0;
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > 32768) { await reader.cancel(); return reply({ error: 'Message too large' }, 413); }
        chunks.push(value);
      }
      const bytes = new Uint8Array(size);
      let offset = 0;
      for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
      input = JSON.parse(new TextDecoder().decode(bytes));
    } catch { return reply({ error: 'Invalid request' }, 400); }
    if (input?.companyFax) return reply({ error: 'Invalid request' }, 400);
    const details = validate(input);
    if (!details) return reply({ error: 'Invalid fields' }, 400);
    if (!contactDeliveryEnabled(env)) return reply({ error: 'Delivery unavailable' }, 503);
    const refused = guard?.(request, input);
    if (refused) return refused;
    if (persist) {
      try { await persist(details); return reply({ ok: true, received: true }, 202); }
      catch { return reply({ error: 'Unable to save inquiry' }, 503); }
    }
    try {
      const response = await send('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env.CONTACT_FROM_EMAIL,
          to: [env.CONTACT_TO_EMAIL],
          ...(details.email ? { reply_to: details.email } : {}),
          subject: `Projet Clevr — ${details.name}`,
          text: `Nom : ${details.name}\nTéléphone : ${details.phone}\nWhatsApp : ${getLeadWhatsapp(details.phone)}\nEmail : ${details.email || 'Non renseigné'}\nBesoin : ${getServiceOption(details.service)?.title || 'À définir ensemble'}\nSite ou réseaux : ${details.businessWebsite || 'Non renseigné'}\nNous a connus par : ${details.source || 'Non renseigné'}\n\n${details.message}`,
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) return reply({ error: 'Delivery failed' }, 502);
      const result = await response.json();
      if (!result.id) return reply({ error: 'Delivery unconfirmed' }, 502);
      return reply({ ok: true }, 200);
    } catch { return reply({ error: 'Delivery failed' }, 502); }
  };
}
