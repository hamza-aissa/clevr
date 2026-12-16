'use client';

import { useEffect, useState } from 'react';
import { HeartIcon } from '@phosphor-icons/react/dist/csr/Heart';
import { LinkedinLogoIcon } from '@phosphor-icons/react/dist/csr/LinkedinLogo';
import { FacebookLogoIcon } from '@phosphor-icons/react/dist/csr/FacebookLogo';
import { XLogoIcon } from '@phosphor-icons/react/dist/csr/XLogo';
import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/csr/WhatsappLogo';
import { LinkSimpleIcon } from '@phosphor-icons/react/dist/csr/LinkSimple';
import styles from '../../styles/blog.module.css';

export function ArticleBookmark({ slug }) {
  const [saved, setSaved] = useState(false);
  const [notice, setNotice] = useState('');
  const key = `clevr-blog-saved:${slug}`;
  useEffect(() => {
    try { setSaved(window.localStorage.getItem(key) === 'true'); } catch {}
  }, [key]);

  function toggle() {
    try {
      window.localStorage.setItem(key, String(!saved));
      setSaved(!saved);
      setNotice(saved ? 'Article retiré de vos favoris.' : 'Article enregistré sur cet appareil.');
    } catch { setNotice('L’enregistrement est indisponible dans ce navigateur.'); }
  }

  return <span className={styles.bookmark}>
    <button type="button" onClick={toggle} aria-pressed={saved} aria-label={saved ? 'Retirer cet article des favoris' : 'Enregistrer cet article sur cet appareil'} title={saved ? 'Article enregistré' : 'Garder pour plus tard'}>
      <HeartIcon size={22} weight={saved ? 'fill' : 'regular'} aria-hidden="true" />
    </button>
    <span className="sr-only" role="status">{notice}</span>
  </span>;
}

export function ArticleShare({ slug, title }) {
  const [url, setUrl] = useState('');
  const [notice, setNotice] = useState('');
  const [manualCopy, setManualCopy] = useState(false);
  useEffect(() => { setUrl(new URL(`/blog/${slug}`, window.location.origin).href); }, [slug]);
  const encoded = encodeURIComponent(url);
  const networks = [
    { label: 'Partager sur LinkedIn', Icon: LinkedinLogoIcon, href: `https://www.linkedin.com/sharing/share-offsite/?url=${encoded}` },
    { label: 'Partager sur X', Icon: XLogoIcon, href: `https://twitter.com/intent/tweet?url=${encoded}&text=${encodeURIComponent(title)}` },
    { label: 'Partager sur Facebook', Icon: FacebookLogoIcon, href: `https://www.facebook.com/sharer/sharer.php?u=${encoded}` },
    { label: 'Partager sur WhatsApp', Icon: WhatsappLogoIcon, href: `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
  ];

  async function copy() {
    try { await navigator.clipboard.writeText(url); setNotice('Lien copié.'); setManualCopy(false); }
    catch { setManualCopy(true); setNotice('Sélectionnez le lien pour le copier.'); }
  }

  return <div>
    <div className={styles.shareButtons}>
      {networks.map(({ label, Icon, href }) => <a key={label} href={url ? href : undefined} target="_blank" rel="noopener noreferrer" aria-label={label} title={label}><Icon size={21} aria-hidden="true" /></a>)}
      <button type="button" onClick={copy} disabled={!url} aria-label="Copier le lien de l’article" title="Copier le lien"><LinkSimpleIcon size={21} aria-hidden="true" /></button>
    </div>
    <p className={styles.shareNotice} role="status">{notice}</p>
    {manualCopy && <input className={styles.copyInput} aria-label="Lien de l’article à copier" readOnly value={url} onFocus={event => event.currentTarget.select()} />}
  </div>;
}
