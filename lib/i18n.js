// Server side of the translation. Each Arabic page calls setLocale('ar') first: the
// choice lives for one request only, so two visitors never share it.
import { cache } from 'react';
import { arabic } from '../content/ar/index.js';
import { hasPublishedArticles } from './blog-visibility.js';
import { localizePath, normalize, translate, translateDeep } from './translate.js';

const request = cache(() => ({ locale: 'fr' }));
export const setLocale = locale => { request().locale = locale; };
export const getLocale = () => request().locale;
export const getDictionary = (locale = getLocale()) => locale === 'ar' ? arabic : null;

export function getT(locale = getLocale()) {
  const dictionary = getDictionary(locale);
  return (text, values) => translate(dictionary, text, values);
}
export const tr = (value, locale = getLocale()) => translateDeep(getDictionary(locale), value);
export const getHref = path => localizePath(path, getLocale());

// Descriptions of photos come from the CMS, in French: one without a translation gets
// a general Arabic sentence rather than a French one.
export function trMedia(items, locale = getLocale()) {
  const dictionary = getDictionary(locale);
  if (!dictionary) return items;
  return items.map(item => ({ ...item, alt: dictionary[normalize(item.alt ?? '')] ?? `${item.project}، من أعمال Clevr` }));
}

// The articles are written in French only.
export const showsArticles = async () => getLocale() === 'fr' && await hasPublishedArticles();
