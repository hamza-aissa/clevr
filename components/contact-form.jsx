'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [notice, setNotice] = useState('');

  return (
    <form
      className="contact-form"
      onSubmit={event => {
        event.preventDefault();
        setNotice('Le formulaire est prêt. L’envoi sera activé lorsque sa destination sera définie.');
      }}
    >
      <label>
        <span>Nom</span>
        <input autoComplete="name" maxLength={120} name="name" required />
      </label>
      <label>
        <span>Email</span>
        <input autoComplete="email" maxLength={254} name="email" required type="email" />
      </label>
      <label>
        <span>Site web de l’entreprise <small>(facultatif)</small></span>
        <input
          autoComplete="url"
          maxLength={2048}
          name="businessWebsite"
          placeholder="https://"
          type="url"
        />
      </label>
      <label>
        <span>Votre message</span>
        <textarea maxLength={5000} name="message" required rows={6} />
      </label>
      <button className="contact-submit" type="submit">
        Envoyer
        <span aria-hidden="true">↗</span>
      </button>
      <p aria-live="polite" className="contact-form-notice">
        {notice || 'L’envoi n’est pas encore activé : ce formulaire ne transmet ni ne stocke vos informations.'}
      </p>
    </form>
  );
}
