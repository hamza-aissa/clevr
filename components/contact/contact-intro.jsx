import Link from 'next/link';
import { Suspense } from 'react';
import ContactForm from './contact-form.jsx';
import { contactDeliveryEnabled } from '../../lib/contact.js';
import styles from './contact-intro.module.css';

export default function ContactIntro({ projectContext = null }) {
  return (
    <section className={styles.intro} aria-labelledby="contact-page-title">
      <div className={styles.copy}>
        <h1 id="contact-page-title">Parlons de<br />votre projet.</h1>
        <p>Une expertise à faire connaître, une idée à mettre en images ou simplement l’envie d’échanger ? Présentez-nous votre projet.</p>
      </div>
      <div className={styles.formPanel}>
        <h2>Quelques mots suffisent.</h2>
        {projectContext && <p className={styles.context}>Vous avez découvert <Link href={`/work/${projectContext.slug}`}>{projectContext.name}</Link>. Dites-nous ce que vous aimeriez construire pour votre activité.</p>}
        <Suspense fallback={<p className="inquiry-notice" role="status">Chargement du formulaire…</p>}>
          <ContactForm deliveryEnabled={contactDeliveryEnabled()} projectContext={projectContext} />
        </Suspense>
      </div>
      <div className={styles.methods} aria-label="Autres moyens de contacter Clevr Agency">
        <a href="tel:+21628762120">+216 28 762 120</a>
        <a href="mailto:professionalchedly@gmail.com">professionalchedly@gmail.com</a>
        <a href="https://www.instagram.com/clevr.agency/" rel="noreferrer" target="_blank">Instagram<span className="sr-only"> (nouvel onglet)</span></a>
        <Link href="/work">Voir nos projets</Link>
      </div>
    </section>
  );
}
