import { getPageMetadata } from '../../lib/page-seo.js';
import PageCta from '../../components/ui/page-cta.jsx';
import SiteHeader from '../../components/layout/site-header.jsx';
import SiteFooter from '../../components/layout/site-footer.jsx';
import { faqGroups } from '../../content/faq.js';
import styles from './faq.module.css';

export const metadata = getPageMetadata({
  path: '/faq',
  title: 'Questions fréquentes | Clevr Agency',
  description: 'Services, devis gratuit, délais : les réponses à vos questions avant de commencer avec Clevr Agency.',
});

export default function FaqPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className={`page-frame ${styles.page}`} data-page="faq">
        <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="faq-title">
          <h1 id="faq-title">Questions<br />fréquentes.</h1>
          <p>Tout ce qu’il faut savoir avant de commencer.</p>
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
        <PageCta id="faq-contact-title" variant="email" title="Une autre question ?"
          body="Écrivez-nous, on vous répond en moins de 24 h."
          action="Demander un devis gratuit" />
        <SiteFooter />
      </main>
    </>
  );
}
