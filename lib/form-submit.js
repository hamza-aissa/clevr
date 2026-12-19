// Browser helper shared by the public forms. The token is requested when the visitor
// first touches a form; a very fast submission waits briefly instead of being refused.
const READY_AFTER = 2500;
const REFRESH_AFTER = 60 * 60 * 1000;
let pending = null;

export function prepareForm() {
  if (pending && Date.now() - pending.startedAt < REFRESH_AFTER) return pending.promise;
  const entry = { startedAt: Date.now() };
  entry.promise = fetch('/api/form-token', { cache: 'no-store', signal: AbortSignal.timeout(10000) })
    .then(response => { if (!response.ok) throw new Error('token-failed'); return response.json(); })
    .then(({ token }) => ({ token, receivedAt: Date.now() }));
  entry.promise.catch(() => { if (pending === entry) pending = null; });
  pending = entry;
  return entry.promise;
}

export async function submitForm(url, values) {
  const { token, receivedAt } = await prepareForm();
  const wait = receivedAt + READY_AFTER - Date.now();
  if (wait > 0) await new Promise(resolve => setTimeout(resolve, wait));
  const response = await fetch(url, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    // Keeps going when the phone switches to WhatsApp.
    keepalive: true,
    body: JSON.stringify({ ...values, formToken: token }), signal: AbortSignal.timeout(20000),
  });
  if (response.status === 400) pending = null;
  if (!response.ok) throw Object.assign(new Error('submission-failed'), { status: response.status });
  return response;
}
