import Link from 'next/link';
import SiteHeader from '../../components/layout/site-header.jsx';
import SiteFooter from '../../components/layout/site-footer.jsx';
import { faqGroups } from '../../content/faq.js';
import styles from './faq.module.css';

export const metadata = {
  title: 'Questions fréquentes | Clevr Agency',
  description: 'Services, préparation, budget et diffusion : les réponses à vos questions pour commencer un projet avec Clevr Agency.',
};

export default function FaqPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className={`page-frame ${styles.page}`} data-page="faq">
        <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="faq-title">
          <h1 id="faq-title">Des questions ?<br />Parlons-en.</h1>
          <p>Un service précis ou un projet de bout en bout : voici quelques réponses pour préparer notre premier échange.</p>
        </section>
        <div className={`${styles.wrap} ${styles.questions}`}>
          {faqGroups.map(group => (
            <section key={group.id} className={styles.group} aria-labelledby={`faq-${group.id}`}>
              <h2 id={`faq-${group.id}`}>{group.title}</h2>
              <div>
                {group.questions.map(({ question, answer }) => (
                  <details key={question} className={styles.item}>
                    <summary>
                      <h3>{question}</h3>
                      <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="M5 12h14" /><path className={styles.vertical} d="M12 5v14" /></svg>
                    </summary>
                    <p>{answer}</p>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
        <section className={styles.contact} aria-labelledby="faq-contact-title">
          <div className={`${styles.wrap} ${styles.contactInner}`}>
            <h2 id="faq-contact-title">Votre question<br />mérite un échange.</h2>
            <div>
              <p>Parlez-nous de votre activité, de votre idée ou de ce que vous aimeriez créer.</p>
              <Link className="home-button" href="/contact">Parlons de votre projet</Link>
            </div>
          </div>
        </section>
        <SiteFooter />
      </main>
    </>
  );
}
