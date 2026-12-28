import Link, { Lines } from '../i18n.jsx';
import { getT } from '../../lib/i18n.js';
import { getWhatsappHref } from '../../lib/whatsapp.js';
import { Suspense } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/ssr/WhatsappLogo';
import ContactForm from './contact-form.jsx';
import { contactDeliveryEnabled } from '../../lib/contact.js';
import styles from './contact-intro.module.css';

const icon = { size: 22, strokeWidth: 1.7, 'aria-hidden': true };

export default function ContactIntro({ projectContext = null }) {
  const t = getT();
  return (
    <section className={styles.intro} aria-labelledby="contact-page-title">
      <div className={styles.copy}>
        <h1 id="contact-page-title"><Lines text={t('Parlons de\nvotre projet.')} /></h1>
        <p>{t('Laissez votre numéro, on vous répond sur WhatsApp ou on vous appelle. Devis gratuit, en moins de 24 h.')}</p>
      </div>
      <div className={styles.formPanel}>
        <h2>{t('10 secondes suffisent.')}</h2>
        {projectContext && <p className={styles.context}>{t('Vous avez découvert')} <Link href={`/work/${projectContext.slug}`}>{projectContext.name}</Link>. {t('Dites-nous ce que vous voulez pour votre activité.')}</p>}
        <Suspense fallback={<p className="inquiry-notice" role="status">{t('Chargement du formulaire…')}</p>}>
          <ContactForm deliveryEnabled={contactDeliveryEnabled()} projectContext={projectContext} />
        </Suspense>
      </div>
      <div className={styles.details}>
        <h2>{t('Nos coordonnées.')}</h2>
        <ul>
          <li><a href="tel:+21628762120"><span className={styles.icon}><Phone {...icon} /></span>
            <span><small>{t('Téléphone')}</small><strong dir="ltr">+216 28 762 120</strong><span>{t('Pour parler de votre projet de vive voix.')}</span></span></a></li>
          <li><a href={getWhatsappHref(t('Bonjour Clevr, je vous écris pour un projet.'))} rel="noreferrer" target="_blank"><span className={styles.icon}><WhatsappLogoIcon size={24} aria-hidden="true" /></span>
            <span><small>WhatsApp</small><strong dir="ltr">+216 28 762 120</strong><span>{t('Le moyen le plus rapide de nous joindre.')}</span><span className="sr-only"> {t('(nouvel onglet)')}</span></span></a></li>
          <li><a href="mailto:contact@clevr-agency.com"><span className={styles.icon}><Mail {...icon} /></span>
            <span><small>{t('Email')}</small><strong>contact@clevr-agency.com</strong><span>{t('Pour un brief, un devis ou une question.')}</span></span></a></li>
          <li><a href="https://www.instagram.com/clevr.agency/" rel="noreferrer" target="_blank"><span className={styles.icon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" /></svg></span>
            <span><small>Instagram</small><strong dir="ltr">@clevr.agency</strong><span>{t('Nos derniers reels et nos coulisses.')}</span><span className="sr-only"> {t('(nouvel onglet)')}</span></span></a></li>
          <li><a href="https://www.facebook.com/clevragency" rel="noreferrer" target="_blank"><span className={styles.icon}>
            <svg width="22" height="22" viewBox="3 4 18 18" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinejoin="round" aria-hidden="true"><path d="M14 8.5h2.5V5H14c-2.2 0-3.5 1.4-3.5 3.6V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9.2c0-.5.2-.7.7-.7Z" /></svg></span>
            <span><small>Facebook</small><strong dir="ltr">Clevr Agency</strong><span>{t('Notre page et nos nouveautés.')}</span><span className="sr-only"> {t('(nouvel onglet)')}</span></span></a></li>
          <li><a href="https://www.google.com/maps/search/?api=1&query=La+Marsa%2C+Tunisie" rel="noreferrer" target="_blank"><span className={styles.icon}><MapPin {...icon} /></span>
            <span><small>{t('Où nous trouver')}</small><strong>{t('La Marsa, Tunisie')}</strong><span>{t('On se déplace chez vous pour les tournages.')}</span><span className="sr-only"> {t('(nouvel onglet)')}</span></span></a></li>
        </ul>
        <p className={styles.delay}><Clock {...icon} size={18} />{t('Réponse en moins de 24 h. Devis gratuit.')}</p>
      </div>
    </section>
  );
}
