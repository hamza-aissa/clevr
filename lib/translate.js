// Shared by the server and the browser. French is the reference: every Arabic text is
// looked up by its French sentence (content/ar), and a missing one stays in French.
export const locales = ['fr', 'ar'];
export const directions = { fr: 'ltr', ar: 'rtl' };

// Non-breaking spaces do not count when a sentence is looked up.
export const normalize = text => text.replace(/[\u00a0\u202f]/g, ' ');

export function translate(dictionary, text, values) {
  let result = dictionary?.[normalize(text)] ?? text;
  if (values) for (const [name, value] of Object.entries(values)) result = result.replaceAll(`{${name}}`, value);
  return result;
}

// Every string of an object or a list. Identifiers, paths and names are not in the
// dictionary: they come back unchanged.
export function translateDeep(dictionary, value) {
  if (!dictionary) return value;
  if (typeof value === 'string') return translate(dictionary, value);
  if (Array.isArray(value)) return value.map(item => translateDeep(dictionary, item));
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, translateDeep(dictionary, item)]));
  return value;
}

// Pages that only exist in French.
const frenchOnly = path => /^\/(blog|api|content|cms-media)(\/|$)/.test(path);

export function localizePath(path, locale) {
  if (locale !== 'ar' || typeof path !== 'string' || !/^\/(?!\/)/.test(path) || /^\/ar(\/|$|\?|#)/.test(path) || frenchOnly(path)) return path;
  return path === '/' ? '/ar' : `/ar${path.replace(/^\/(?=[#?])/, '')}`;
}

// Same page in the other language; the articles have no Arabic version.
export function switchPath(pathname, locale) {
  if (locale === 'ar') return pathname.replace(/^\/ar(?=\/|$)/, '') || '/';
  return frenchOnly(pathname) ? '/ar' : localizePath(pathname, 'ar');
}
