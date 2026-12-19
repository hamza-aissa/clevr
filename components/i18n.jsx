'use client';

import NextLink from 'next/link';
import { createContext, Fragment, useContext, useMemo } from 'react';
import { localizePath, translate } from '../lib/translate.js';

const LocaleContext = createContext({ locale: 'fr', dictionary: null });

export function LocaleProvider({ locale, dictionary, children }) {
  const value = useMemo(() => ({ locale, dictionary }), [locale, dictionary]);
  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}
export const useLocale = () => useContext(LocaleContext).locale;
export function useT() {
  const { dictionary } = useContext(LocaleContext);
  return useMemo(() => (text, values) => translate(dictionary, text, values), [dictionary]);
}

// Link that stays in the language of the page.
export default function Link({ href, ...props }) {
  return <NextLink href={localizePath(href, useLocale())} {...props} />;
}

// Points towards the reading direction.
export const Arrow = () => <span aria-hidden="true">{useLocale() === 'ar' ? '←' : '→'}</span>;

// A title written on several lines ("Parlons de\nvotre projet.").
export const Lines = ({ text }) => text.split('\n').map((line, index) => <Fragment key={index}>{index > 0 && <br />}{line}</Fragment>);
