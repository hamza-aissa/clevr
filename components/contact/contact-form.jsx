'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { getServiceOption, serviceOptions } from '../../content/services.js';
import { prepareForm, submitForm } from '../../lib/form-submit.js';

export default function ContactForm({ deliveryEnabled = false, projectContext = null }) {
  const searchParams = useSearchParams();
  const requestedService = getServiceOption(searchParams.get('service'))?.id || '';
  const [selectedService, setSelectedService] = useState(requestedService);
  useEffect(() => { setSelectedService(requestedService); }, [requestedService]);
  const [status, setStatus] = useState('idle');
  const [notice, setNotice] = useState('');
  const [draft, setDraft] = useState('');
  const contextualIntro = projectContext ? `Je vous contacte après avoir découvert le projet ${projectContext.name}.\n\nMon projet : ` : '';

  async function submit(event) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    if (projectContext && values.message.trim() === contextualIntro.trim()) {
      const field = form.elements.namedItem('message');
      field.setCustomValidity('Ajoutez quelques mots sur votre projet.');
      field.reportValidity();
      return;
    }
    if (!deliveryEnabled) {
      const serviceTitle = getServiceOption(values.service)?.title || 'À définir ensemble';
      const body = `Nom : ${values.name}\nEmail : ${values.email}\nBesoin : ${serviceTitle}\nSite : ${values.businessWebsite || 'Non renseigné'}\n\n${values.message}`;
      setDraft(`mailto:contact@clevr-agency.com?subject=${encodeURIComponent('Un projet avec Clevr — ' + values.name)}&body=${encodeURIComponent(body)}`);
      setNotice('Votre brouillon est prêt. Ouvrez votre messagerie pour le vérifier et l’envoyer. Aucun message n’a encore été envoyé.');
      return;
    }
    setStatus('sending');
    setNotice('Envoi de votre message…');
    try {
      await submitForm('/api/contact', values);
      setStatus('success');
      setNotice('Votre demande a bien été reçue. Merci d’avoir partagé votre projet avec Clevr.');
      form.reset();
      setSelectedService('');
    } catch (error) {
      setStatus('error');
      setNotice(error.status === 429
        ? 'Vous avez déjà envoyé plusieurs messages. Réessayez dans une heure ou écrivez à contact@clevr-agency.com.'
        : 'L’envoi n’a pas pu être confirmé. Réessayez ou écrivez à contact@clevr-agency.com.');
    }
  }

  return (
    <form className="inquiry-form" onFocus={deliveryEnabled ? () => { prepareForm().catch(() => {}); } : undefined} onSubmit={submit} onChange={() => { setDraft(''); if (status !== 'sending') { setNotice(''); setStatus('idle'); } }}>
      {!deliveryEnabled && <p className="inquiry-form-intro">Présentez votre projet ici, puis envoyez-le depuis votre messagerie. Vous pouvez aussi nous écrire directement à <a href="mailto:contact@clevr-agency.com">contact@clevr-agency.com</a>.</p>}
      <label><span>Votre nom</span><input autoComplete="name" maxLength={120} name="name" required /></label>
      <label><span>Votre email</span><input autoComplete="email" maxLength={254} name="email" required type="email" /></label>
      <label><span>Le site de votre entreprise <small>(facultatif)</small></span><input autoComplete="url" maxLength={2048} name="businessWebsite" placeholder="https://" type="url" /></label>
      <label><span>Votre besoin <small>(facultatif)</small></span>
        <select name="service" value={selectedService} onChange={event => setSelectedService(event.target.value)}>
          <option value="">À définir ensemble</option>
          {serviceOptions.map(option => <option key={option.id} value={option.id}>{option.title}</option>)}
        </select>
      </label>
      <label><span>Votre projet</span><textarea key={projectContext?.slug ?? 'general'} maxLength={5000} name="message" required rows={5}
        defaultValue={contextualIntro} onInput={event => event.currentTarget.setCustomValidity('')}
        placeholder="Votre activité, ce que vous souhaitez créer, vos premières idées…" /></label>
      <div className="inquiry-honeypot" aria-hidden="true"><label>Ne pas remplir<input name="companyFax" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="home-button inquiry-submit" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Envoi en cours…' : deliveryEnabled ? 'Envoyer mon message' : 'Préparer mon email'}
      </button>
      <p role="status" aria-live="polite" className={`inquiry-notice ${status === 'error' ? 'is-error' : ''}`}>{notice || (deliveryEnabled ? 'Vos coordonnées servent uniquement à échanger sur votre demande.' : 'Vous gardez la main sur l’envoi depuis votre application email.')}</p>
      {draft && <a className="home-text-link" href={draft}>Ouvrir mon application email</a>}
      {status === 'error' && <a className="home-text-link" href="mailto:contact@clevr-agency.com">Nous écrire par email</a>}
    </form>
  );
}
