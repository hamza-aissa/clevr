import { cmsEnabled, subscribeToNewsletter } from '../../../lib/cms.js';
import { createFormGuard } from '../../../lib/form-guard.js';

const guard = createFormGuard('newsletter');

export async function POST(request) {
  const reply = (body, status) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
  const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : new URL(request.url).origin;
  if (request.headers.get('origin') !== origin) return reply({ error: 'Forbidden' }, 403);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({ error: 'JSON required' }, 415);
  let input;
  try {
    const reader = request.body?.getReader();
    if (!reader) return reply({ error: 'Empty request' }, 400);
    const chunks = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 2048) { await reader.cancel(); return reply({ error: 'Request too large' }, 413); }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    input = JSON.parse(new TextDecoder().decode(bytes));
  } catch { return reply({ error: 'Invalid request' }, 400); }
  if (!input || input.companyFax || input.consent !== 'yes' || typeof input.email !== 'string' || input.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email)) return reply({ error: 'Invalid fields' }, 400);
  if (!cmsEnabled()) return reply({ error: 'Newsletter unavailable' }, 503);
  const refused = guard(request, input);
  if (refused) return refused;
  try {
    await subscribeToNewsletter(input.email.trim().toLowerCase(), ['footer','home','blog'].includes(input.source) ? input.source : 'footer', 'J’accepte de recevoir les actualités et conseils de Clevr par email. Je peux me désabonner à tout moment en écrivant à contact@clevr-agency.com.');
    return reply({ ok: true }, 200);
  } catch { return reply({ error: 'Unable to save subscription' }, 503); }
}
