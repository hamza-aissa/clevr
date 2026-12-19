'use client';

import { useEffect, useRef } from 'react';
import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/csr/WhatsappLogo';
import { useT } from '../i18n.jsx';
import styles from './contact-success.module.css';

// Card shown over a darkened page while WhatsApp opens. `saved` says whether the request
// was also stored on our side: we only promise a call back when it was.
export default function ContactSuccess({ name, href, saved, onClose }) {
  const t = useT();
  const dialog = useRef(null);

  useEffect(() => {
    const element = dialog.current;
    const root = document.documentElement;
    const previous = root.style.overflow;
    element.showModal();
    root.style.overflow = 'hidden';
    return () => { root.style.overflow = previous; };
  }, []);

  return (
    <dialog ref={dialog} className={styles.card} aria-labelledby="contact-success-title" aria-describedby="contact-success-body" onClose={onClose}
      onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
      <div className={styles.content}>
        <svg className={styles.check} viewBox="0 0 72 72" width="72" height="72" fill="none" aria-hidden="true">
          <circle cx="36" cy="36" r="33" stroke="currentColor" strokeWidth="3" pathLength="1" />
          <path d="m22 37 10 10 19-21" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength="1" />
        </svg>
        <h2 id="contact-success-title">{t('Plus qu’un geste.')}</h2>
        <p id="contact-success-body">{t('Merci {name}. WhatsApp s’ouvre avec votre message : appuyez sur envoyer.', { name })}</p>
        <p role="status" aria-live="polite">{saved ? t('Votre numéro est bien noté : on vous répond ou on vous appelle en moins de 24 h.') : saved === false ? t('Pensez à appuyer sur envoyer dans WhatsApp, sinon votre message ne nous parviendra pas.') : ''}</p>
        <div className={styles.actions}>
          {/* A button, not a link: the address holds the visitor's name and number, and audience
              tools record the links that are clicked. */}
          <button className="home-button" type="button" onClick={() => { const tab = window.open(href, '_blank'); if (tab) tab.opener = null; }} autoFocus><WhatsappLogoIcon size={24} aria-hidden="true" />{t('Ouvrir WhatsApp')}</button>
          <button className={styles.link} type="button" onClick={() => dialog.current?.close()}>{t('Fermer')}</button>
        </div>
      </div>
    </dialog>
  );
}
