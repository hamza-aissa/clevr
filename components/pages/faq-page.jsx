import { getPageMetadata } from '../../lib/page-seo.js';
import { getT, tr } from '../../lib/i18n.js';
import { Lines } from '../i18n.jsx';
import PageCta from '../ui/page-cta.jsx';
import SiteHeader from '../layout/site-header.jsx';
import SiteFooter from '../layout/site-footer.jsx';
import { faqGroups } from '../../content/faq.js';
import styles from './faq.module.css';

export const getMetadata = locale => getPageMetadata({
  locale,
  path: '/faq',
  title: 'Questions fréquentes | Clevr Agency',
  description: 'Services, devis gratuit, délais : les réponses à vos questions avant de commencer avec Clevr Agency.',
});

export default function FaqPage() {
  const t = getT();
  return (
    <>
      <SiteHeader />
      <main id="main-content" className={`page-frame ${styles.page}`} data-page="faq">
        <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="faq-title">
          <h1 id="faq-title"><Lines text={t('Questions\nfréquentes.')} /></h1>
          <p>{t('Tout ce qu’il faut savoir avant de commencer.')}</p>
        </section>
        <div className={`${styles.wrap} ${styles.questions}`}>
          {tr(faqGroups).map(group => (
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
        <PageCta id="faq-contact-title" variant="email" title={t('Une autre question ?')}
          body={t('Écrivez-nous, on vous répond en moins de 24 h.')}
          action={t('Demander un devis gratuit')} />
        <SiteFooter />
      </main>
    </>
  );
}
