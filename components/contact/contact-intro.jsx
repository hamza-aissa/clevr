import Link from 'next/link';
import { Suspense } from 'react';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/ssr/WhatsappLogo';
import ContactForm from './contact-form.jsx';
import { contactDeliveryEnabled } from '../../lib/contact.js';
import styles from './contact-intro.module.css';

const icon = { size: 22, strokeWidth: 1.7, 'aria-hidden': true };

export default function ContactIntro({ projectContext = null }) {
  return (
    <section className={styles.intro} aria-labelledby="contact-page-title">
      <div className={styles.copy}>
        <h1 id="contact-page-title">Parlons de<br />votre projet.</h1>
        <p>Dites-nous ce que vous voulez filmer. Devis gratuit, réponse en moins de 24 h.</p>
      </div>
      <div className={styles.formPanel}>
        <h2>Quelques mots suffisent.</h2>
        {projectContext && <p className={styles.context}>Vous avez découvert <Link href={`/work/${projectContext.slug}`}>{projectContext.name}</Link>. Dites-nous ce que vous voulez pour votre activité.</p>}
        <Suspense fallback={<p className="inquiry-notice" role="status">Chargement du formulaire…</p>}>
          <ContactForm deliveryEnabled={contactDeliveryEnabled()} projectContext={projectContext} />
        </Suspense>
      </div>
      <div className={styles.details}>
        <h2>Nos coordonnées.</h2>
        <ul>
          <li><a href="tel:+21628762120"><span className={styles.icon}><Phone {...icon} /></span>
            <span><small>Téléphone</small><strong>+216 28 762 120</strong><span>Pour parler de votre projet de vive voix.</span></span></a></li>
          <li><a href="https://wa.me/21628762120?text=Bonjour%20Clevr%2C%20je%20vous%20%C3%A9cris%20pour%20un%20projet." rel="noreferrer" target="_blank"><span className={styles.icon}><WhatsappLogoIcon size={24} aria-hidden="true" /></span>
            <span><small>WhatsApp</small><strong>+216 28 762 120</strong><span>Toujours disponibles, écrivez-nous quand vous voulez.</span><span className="sr-only"> (nouvel onglet)</span></span></a></li>
          <li><a href="mailto:contact@clevr-agency.com"><span className={styles.icon}><Mail {...icon} /></span>
            <span><small>Email</small><strong>contact@clevr-agency.com</strong><span>Pour un brief, un devis ou une question.</span></span></a></li>
          <li><a href="https://www.instagram.com/clevr.agency/" rel="noreferrer" target="_blank"><span className={styles.icon}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" /></svg></span>
            <span><small>Instagram</small><strong>@clevr.agency</strong><span>Nos derniers reels et nos coulisses.</span><span className="sr-only"> (nouvel onglet)</span></span></a></li>
          <li><a href="https://www.google.com/maps/search/?api=1&query=La+Marsa%2C+Tunisie" rel="noreferrer" target="_blank"><span className={styles.icon}><MapPin {...icon} /></span>
            <span><small>Où nous trouver</small><strong>La Marsa, Tunisie</strong><span>On se déplace chez vous pour les tournages.</span><span className="sr-only"> (carte, nouvel onglet)</span></span></a></li>
        </ul>
        <p className={styles.delay}><Clock {...icon} size={18} />Réponse en moins de 24 h. Devis gratuit.</p>
      </div>
    </section>
  );
}
