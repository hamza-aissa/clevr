'use client';

import { useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import styles from './contact-success.module.css';

// Confirmation card shown over a darkened page once the message has been received.
export default function ContactSuccess({ name, email, onClose }) {
  const dialog = useRef(null);
  const router = useRouter();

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
        <h2 id="contact-success-title">Message envoyé.</h2>
        <p id="contact-success-body">Merci {name}. On vous répond en moins de 24 h, à l’adresse <strong>{email}</strong>.</p>
        <div className={styles.actions}>
          <button className="home-button" type="button" onClick={() => dialog.current?.close()} autoFocus>C’est noté</button>
          <button className={styles.link} type="button" onClick={() => { dialog.current?.close(); router.push('/work'); }}>Voir nos réalisations</button>
        </div>
      </div>
    </dialog>
  );
}
