'use client';

import { useId, useState } from 'react';
import { useT } from '../i18n.jsx';
import { prepareForm, submitForm } from '../../lib/form-submit.js';
import styles from './newsletter-form.module.css';

export default function NewsletterForm({ source = 'footer' }) {
  const t = useT();
  const id = useId();
  const [status, setStatus] = useState('idle');
  const [notice, setNotice] = useState('');
  async function submit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus('sending');
    setNotice(t('Inscription en cours…'));
    try {
      await submitForm('/api/newsletter', { ...data, source });
      setStatus('success');
      setNotice(t('Merci ! Votre inscription à la newsletter Clevr est enregistrée.'));
      form.reset();
    } catch (error) {
      setStatus('error');
      setNotice(error.status === 429 ? t('Trop d’inscriptions depuis votre connexion. Réessayez dans une heure.') : t('Votre inscription n’a pas pu être enregistrée. Réessayez dans quelques instants.'));
    }
  }
  return <form className={styles.form} onFocus={() => { prepareForm().catch(() => {}); }} onSubmit={submit} aria-label={t('Inscription à la newsletter Clevr')}>
    <label htmlFor={`${id}-email`}>{t('Votre adresse email')}</label>
    <div className={styles.row}>
      <input id={`${id}-email`} name="email" type="email" autoComplete="email" placeholder={t('vous@entreprise.com')} dir="ltr" maxLength={254} required />
      <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? t('Inscription…') : t('Je m’abonne')}</button>
    </div>
    <label className={styles.consent}><input type="checkbox" name="consent" value="yes" required /><span>{t('J’accepte de recevoir les emails de Clevr. Désabonnement à tout moment :')} <a href="mailto:contact@clevr-agency.com">contact@clevr-agency.com</a>.</span></label>
    <div className={styles.trap} aria-hidden="true"><label>{t('Ne pas remplir')}<input name="companyFax" tabIndex={-1} autoComplete="off" /></label></div>
    <p className={styles.notice} role="status" aria-live="polite" data-error={status === 'error'}>{notice}</p>
  </form>;
}
