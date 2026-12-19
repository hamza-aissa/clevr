'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { CheckIcon } from '@phosphor-icons/react/dist/csr/Check';
import { CookieIcon } from '@phosphor-icons/react/dist/csr/Cookie';
import { tracking, tracksVisits } from '../../content/tracking.js';
import { track } from '../../lib/track.js';
import Link, { useT } from '../i18n.jsx';
import styles from './consent.module.css';

const KEY = 'clevr-consent';
const ASK_AGAIN = 182 * 24 * 60 * 60 * 1000; // six months
const OPEN = 'clevr:cookies';

function readChoice() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved && Date.now() - saved.at < ASK_AGAIN ? saved.choice : null;
  } catch { return null; }
}

function addScript(src) {
  const script = document.createElement('script');
  script.async = true;
  script.src = src;
  document.head.append(script);
}

// Called once, and only after "Accepter".
function startTools() {
  if (window.clevrTracking) return;
  window.clevrTracking = true;
  if (tracking.ga4) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    // Audience only: nothing is shared with Google's advertising.
    window.gtag('config', tracking.ga4, { allow_google_signals: false, allow_ad_personalization_signals: false });
    addScript(`https://www.googletagmanager.com/gtag/js?id=${tracking.ga4}`);
  }
  if (tracking.metaPixel) {
    const fbq = window.fbq = function (...args) { fbq.callMethod ? fbq.callMethod(...args) : fbq.queue.push(args); };
    Object.assign(fbq, { push: fbq, loaded: true, version: '2.0', queue: [] });
    window._fbq = fbq;
    fbq('init', tracking.metaPixel);
    addScript('https://connect.facebook.net/en_US/fbevents.js');
  }
}

function removeCookies() {
  // Google writes them on the widest domain it can: try every level of the address.
  const labels = window.location.hostname.split('.');
  const domains = ['', ...labels.slice(1).map((_, index) => `; domain=.${labels.slice(index).join('.')}`)];
  for (const part of document.cookie.split(';')) {
    const name = part.split('=')[0].trim();
    if (/^(_ga|_gid|_fbp|_fbc)/.test(name)) for (const domain of domains) document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
}

export default function Consent() {
  return tracksVisits() ? <Banner /> : null;
}

function Banner() {
  const pathname = usePathname();
  const [choice, setChoice] = useState(undefined); // undefined: not read yet
  const [open, setOpen] = useState(false);
  const seen = useRef(null);

  useEffect(() => {
    const saved = readChoice();
    setChoice(saved);
    if (saved === 'no') removeCookies(); // the tools may have written one while the page was closing
    const show = () => setOpen(true);
    window.addEventListener(OPEN, show);
    // Not over the opening animation.
    // Nor over the legal pages: they must stay readable before answering.
    const legal = /\/(cookies|confidentialite|mentions-legales)$/;
    const timer = saved ? 0 : setTimeout(() => { if (!legal.test(window.location.pathname)) show(); }, 2600);
    return () => { window.removeEventListener(OPEN, show); clearTimeout(timer); };
  }, []);

  useEffect(() => {
    if (choice !== 'yes') return;
    startTools();
    // Google follows the changes of page by itself; Meta has to be told.
    if (seen.current !== pathname) { seen.current = pathname; window.fbq?.('track', 'PageView'); }
  }, [choice, pathname]);

  // WhatsApp, phone and email links, wherever they are.
  useEffect(() => {
    const onClick = event => {
      const href = event.target.closest?.('a[href]')?.href ?? '';
      const method = /^https:\/\/wa\.me\/\d/.test(href) ? 'whatsapp' : /^tel:/.test(href) ? 'telephone' : /^mailto:/.test(href) ? 'email' : null;
      if (method) track('contact', { method });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  function decide(next) {
    const stop = next === 'no' && window.clevrTracking;
    try { localStorage.setItem(KEY, JSON.stringify({ choice: next, at: Date.now() })); } catch { /* Private mode: asked again next time. */ }
    setChoice(next);
    setOpen(false);
    if (next === 'no') removeCookies();
    if (stop) window.location.reload(); // the only way to unload the tools
  }

  return open && choice !== undefined ? <ConsentCard onDecide={decide} onClose={() => setOpen(false)} /> : null;
}

// In the middle of the screen, over the darkened and blurred page. Escape closes it without
// an answer: nothing is loaded, and the question comes back on the next visit.
function ConsentCard({ onDecide, onClose }) {
  const t = useT();
  const dialog = useRef(null);
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.style.overflow;
    dialog.current.showModal();
    dialog.current.focus(); // on the card itself, not on the first link
    root.style.overflow = 'hidden';
    return () => { root.style.overflow = previous; };
  }, []);
  return <dialog ref={dialog} className={styles.card} tabIndex={-1} aria-labelledby="consent-title" onClose={onClose}>
    <span className={styles.icon} aria-hidden="true"><CookieIcon size={44} weight="duotone" /></span>
    <h2 id="consent-title">{t('On peut mesurer les visites ?')}</h2>
    <p>{t('Des cookies nous montrent quelles pages vous intéressent. Si vous refusez, le site marche pareil.')} <Link href="/cookies" onClick={onClose}>{t('En savoir plus')}</Link></p>
    <button className={styles.accept} type="button" onClick={() => onDecide('yes')}><CheckIcon size={24} weight="bold" aria-hidden="true" />{t('Accepter')}</button>
    <button className={styles.refuse} type="button" onClick={() => onDecide('no')}>{t('Refuser')}</button>
  </dialog>;
}

// In the footer, so that a choice can always be changed.
export function ConsentLink({ className }) {
  const t = useT();
  if (!tracksVisits()) return null;
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN))}>{t('Gérer les cookies')}</button>;
}
