// Server-only abuse protection for the anonymous forms (contact, comments, newsletter).
// Two layers: a signed, time-stamped token obtained from /api/form-token, and a per-visitor rate limit.
// Counters live in memory: the site runs as a single process, and a restart merely resets them.
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { isIP } from 'node:net';

export const MIN_TOKEN_AGE = 2000;
export const MAX_TOKEN_AGE = 2 * 60 * 60 * 1000;
const CLOCK_TOLERANCE = 5000;
const HOUR = 60 * 60 * 1000;
const LIMITS = { contact: 5, comments: 10, newsletter: 5 };
const MAX_KEYS = 10000;

const fallbackSecret = randomBytes(32).toString('hex');
const sign = (timestamp, secret) => createHmac('sha256', secret).update(`clevr-form:${timestamp}`).digest('hex');
const secretFrom = env => env.CMS_SERVICE_KEY || fallbackSecret;

export function issueFormToken({ env = process.env, now = Date.now() } = {}) {
  return `${now}.${sign(now, secretFrom(env))}`;
}

export function validFormToken(token, { env = process.env, now = Date.now() } = {}) {
  const match = typeof token === 'string' && /^(\d{13})\.([a-f0-9]{64})$/.exec(token);
  if (!match) return false;
  if (!timingSafeEqual(Buffer.from(match[2]), Buffer.from(sign(match[1], secretFrom(env))))) return false;
  const age = now - Number(match[1]);
  return age >= MIN_TOKEN_AGE && age <= MAX_TOKEN_AGE + CLOCK_TOLERANCE;
}

// Cloudflare always sets CF-Connecting-IP itself, so visitors cannot forge it through the tunnel.
// The last X-Forwarded-For entry is the one added by our own reverse proxy.
export function visitorKey(headers) {
  const address = (headers.get('cf-connecting-ip') || headers.get('x-forwarded-for')?.split(',').at(-1) || '').trim();
  if (isIP(address) === 4) return address;
  if (isIP(address) !== 6) return 'unknown';
  // An IPv6 visitor usually owns a whole /64: count the network, not each address.
  const [head, tail] = address.toLowerCase().split('::');
  const left = head ? head.split(':') : [];
  const right = tail ? tail.split(':') : [];
  const groups = tail === undefined ? left : [...left, ...Array(Math.max(0, 8 - left.length - right.length)).fill('0'), ...right];
  return groups.slice(0, 4).map(group => group.replace(/^0+(?=.)/, '')).join(':');
}

export function createRateLimiter({ limits = LIMITS, windowMs = HOUR } = {}) {
  const hits = new Map();
  return function take(scope, visitor, now = Date.now()) {
    const key = `${scope}|${visitor}`;
    const recent = (hits.get(key) ?? []).filter(time => now - time < windowMs);
    if (recent.length >= limits[scope]) {
      hits.set(key, recent);
      return Math.ceil((recent[0] + windowMs - now) / 1000);
    }
    if (hits.size >= MAX_KEYS && !hits.has(key)) {
      for (const [other, times] of hits) if (now - times.at(-1) >= windowMs) hits.delete(other);
      if (hits.size >= MAX_KEYS) hits.delete(hits.keys().next().value);
    }
    recent.push(now);
    hits.set(key, recent);
    return 0;
  };
}

// Returns null when the submission may proceed, otherwise the response to send.
export function createFormGuard(scope, { env = process.env, take = createRateLimiter(), clock = Date.now } = {}) {
  return function guard(request, input) {
    const refuse = (error, status, headers) => Response.json({ error }, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
    if (!validFormToken(input?.formToken, { env, now: clock() })) return refuse('Invalid form token', 400);
    const retryAfter = take(scope, visitorKey(request.headers), clock());
    return retryAfter ? refuse('Too many requests', 429, { 'Retry-After': String(retryAfter) }) : null;
  };
}
