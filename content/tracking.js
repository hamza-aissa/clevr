// Audience tools. These identifiers are public: they are sent to every visitor's browser.
// Both empty: no banner, no tracking cookie, and the legal pages say so.
export const tracking = {
  ga4: 'G-RD47BKQ85Y', // Google Analytics, "G-XXXXXXXXXX"
  metaPixel: '', // Meta (Facebook and Instagram ads), digits only
};

export const tracksVisits = (config = tracking) => Boolean(config.ga4 || config.metaPixel);

// Sentences of the legal pages that depend on the tools in use: { when, text }.
export function legalApplies(when, config = tracking) {
  return { tracking: tracksVisits(config), noTracking: !tracksVisits(config), ga4: Boolean(config.ga4), metaPixel: Boolean(config.metaPixel) }[when] ?? true;
}
