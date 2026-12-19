// Tells the audience tools what happened. Does nothing until the visitor has accepted them.
// Never pass a name, a number or a message: only what was done, and where.
const metaEvents = { generate_lead: 'Lead', contact: 'Contact' };

export function track(name, details = {}) {
  if (typeof window === 'undefined') return;
  window.gtag?.('event', name, details);
  if (metaEvents[name]) window.fbq?.('track', metaEvents[name], details);
}
