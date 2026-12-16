export function getSiteOrigin(environment = process.env) {
  const configured = environment.SITE_URL || (environment.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${environment.VERCEL_PROJECT_PRODUCTION_URL}`
    : '');

  if (configured) {
    const url = new URL(configured);
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) {
      throw new Error('SITE_URL must be a public HTTP or HTTPS URL without credentials.');
    }
    return url.origin;
  }

  return environment.NODE_ENV === 'production' ? undefined : 'http://localhost:3000';
}

export function absoluteSiteUrl(path, origin = getSiteOrigin()) {
  return origin ? new URL(path, origin).href : undefined;
}
