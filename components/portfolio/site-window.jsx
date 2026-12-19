'use client';

import { useT } from '../i18n.jsx';
import ResponsiveImage from '../ui/responsive-image.jsx';
import styles from '../../styles/site-window.module.css';

// A client website in a browser frame. The page scrolls by itself under the mouse
// (and slowly on touch screens); a click opens the real site.
export default function SiteWindow({ site, name }) {
  const t = useT();
  return (
    <a className={styles.window} href={site.url} target="_blank" rel="noreferrer" aria-label={`${t('Visiter le site')} ${name} ${t('(nouvel onglet)')}`}>
      <span className={styles.bar} dir="ltr" aria-hidden="true"><i /><i /><i /><span>{site.label}</span><b>{t('Visiter')} ↗</b></span>
      <span className={styles.view}>
        <ResponsiveImage src={site.image} alt={t('Page d’accueil du site {name}', { name })} width={site.width} height={site.height} sizes="(max-width: 1000px) 88vw, 820px" loading="lazy" decoding="async" />
      </span>
    </a>
  );
}
