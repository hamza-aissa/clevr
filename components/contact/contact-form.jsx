'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/csr/WhatsappLogo';
import { getServiceOption, serviceOptions } from '../../content/services.js';
import { prepareForm, submitForm } from '../../lib/form-submit.js';
import { getWhatsappHref } from '../../lib/whatsapp.js';
import { track } from '../../lib/track.js';
import Link, { useT } from '../i18n.jsx';
import ContactSuccess from './contact-success.jsx';

// Ten seconds to fill in: a name, a number, a need. The request is saved in the CMS (so a
// visitor who does not press "send" in WhatsApp can still be called back) and WhatsApp
// opens with the message already written.
export default function ContactForm({ deliveryEnabled = false, projectContext = null }) {
  const t = useT();
  const searchParams = useSearchParams();
  const requestedService = getServiceOption(searchParams.get('service'))?.id || '';
  const [selectedService, setSelectedService] = useState(requestedService);
  const [result, setResult] = useState(null); // { name, href, saved: null | true | false }
  useEffect(() => { setSelectedService(requestedService); }, [requestedService]);
  // Ready before the click: nothing may delay the opening of WhatsApp.
  useEffect(() => { if (deliveryEnabled) prepareForm().catch(() => {}); }, [deliveryEnabled]);

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const name = values.name.trim(), phone = values.phone.trim(), message = values.message.trim();
    const service = getServiceOption(values.service);
    const text = [
      t('Bonjour Clevr, je suis {name}.', { name }),
      `${t('Mon numéro :')} ${phone}`,
      ...(service ? [`${t('Mon besoin :')} ${t(service.title)}`] : []),
      ...(projectContext ? [t('J’ai vu votre travail pour {project}.', { project: projectContext.name })] : []),
      ...(message ? ['', message] : []),
    ].join('\n');
    const href = getWhatsappHref(text);
    const request = { ...values, name, phone, message: [projectContext && `(Projet vu : ${projectContext.name})`, message].filter(Boolean).join('\n\n') };
    setResult({ name, href, saved: null });
    if (deliveryEnabled) {
      submitForm('/api/contact', request)
        .then(() => setResult(current => current && { ...current, saved: true }))
        .catch(() => setResult(current => current && { ...current, saved: false }));
    } else setResult({ name, href, saved: false });
    // Inside the click, otherwise phones block it. The card keeps a button in any case.
    track('generate_lead', { service: service?.id ?? 'non precise' });
    const tab = window.open(href, '_blank');
    if (tab) tab.opener = null;
  }

  return (<>
    <form className="inquiry-form inquiry-quick" onSubmit={submit}>
      <label><span>{t('Votre nom')}</span><input autoComplete="name" maxLength={120} name="name" required /></label>
      <label><span>{t('Votre numéro de téléphone')}</span><input autoComplete="tel" inputMode="tel" maxLength={30} name="phone" required pattern="(?:[ .\+\-\(\)]*[0-9]){8,15}[ .\-\(\)]*" title={t('Au moins 8 chiffres, avec ou sans indicatif')} type="tel" dir="ltr" placeholder="+216 …" /></label>
      <label><span>{t('Votre besoin')}</span>
        <select name="service" value={selectedService} onChange={event => setSelectedService(event.target.value)}>
          <option value="">{t('Je ne sais pas encore')}</option>
          {serviceOptions.map(option => <option key={option.id} value={option.id}>{t(option.title)}</option>)}
        </select>
      </label>
      <label><span>{t('En quelques mots')} <small>{t('(facultatif)')}</small></span><textarea maxLength={1500} name="message" rows={3} placeholder={t('Ex. : 4 reels par mois pour mon restaurant')} /></label>
      <div className="inquiry-honeypot" aria-hidden="true"><label>{t('Ne pas remplir')}<input name="companyFax" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="home-button inquiry-submit" type="submit"><WhatsappLogoIcon size={24} aria-hidden="true" />{t('Envoyer sur WhatsApp')}</button>
      <p className="inquiry-notice">{t('WhatsApp s’ouvre avec votre message déjà écrit. Votre numéro reste entre nous.')} <Link href="/confidentialite">{t('Comment on l’utilise')}</Link></p>
    </form>
    {result && <ContactSuccess {...result} onClose={() => setResult(null)} />}
  </>);
}
