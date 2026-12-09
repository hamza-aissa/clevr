'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [notice, setNotice] = useState('');

  return (
    <form
      className="contact-form grid gap-[20px] [&_label]:grid [&_label]:gap-[9px] [&_label>span]:text-[11px] [&_label>span]:font-semibold [&_label>span]:tracking-[.06em] [&_label_small]:text-muted-dark [&_label_small]:font-normal [&_label_small]:tracking-0 [&_input]:w-full [&_input]:rounded-[8px] [&_input]:[background:transparent] [&_input]:text-black [&_input]:text-[14px] [&_input]:[resize:vertical] [&_input]:py-[14px] [&_input]:px-[15px] [&_input]:[border:1px_solid_#17191630] [&_textarea]:w-full [&_textarea]:rounded-[8px] [&_textarea]:[background:transparent] [&_textarea]:text-black [&_textarea]:text-[14px] [&_textarea]:[resize:vertical] [&_textarea]:py-[14px] [&_textarea]:px-[15px] [&_textarea]:[border:1px_solid_#17191630] [&_input:focus]:[outline:2px_solid_var(--green)] [&_input:focus]:[outline-offset:2px] [&_textarea:focus]:[outline:2px_solid_var(--green)] [&_textarea:focus]:[outline-offset:2px]"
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
      <button className="contact-submit flex justify-between items-center w-full rounded-[999px] [background:var(--black)] text-ink text-[13px] font-semibold cursor-pointer py-[15px] px-[19px] gap-[20px] [border:0] [&:hover:not(:disabled)]:[background:var(--green)] [&:disabled]:cursor-not-allowed [&_span]:text-[17px]" type="submit">
        Envoyer
        <span aria-hidden="true">↗</span>
      </button>
      <p aria-live="polite" className="contact-form-notice min-h-[1.5em] text-muted-dark text-[11px] leading-[1.6]">
        {notice || 'L’envoi n’est pas encore activé : ce formulaire ne transmet ni ne stocke vos informations.'}
      </p>
    </form>
  );
}
