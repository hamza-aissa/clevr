import Link from '../i18n.jsx';
import SiteHeader from '../layout/site-header.jsx';
import SiteFooter from '../layout/site-footer.jsx';
import { getT, showsArticles, tr } from '../../lib/i18n.js';
import { legalApplies } from '../../content/tracking.js';
import { legalLinks, legalPages, legalUpdated } from '../../content/legal.js';
import { getPageMetadata } from '../../lib/page-seo.js';
import styles from './legal-page.module.css';

export function getLegalMetadata(path, locale = 'fr') {
  const { title, description } = legalPages[path];
  return getPageMetadata({ locale, path, title: `${tr(title, locale)} | Clevr Agency`, description });
}

export default async function LegalPage({ path }) {
  const showBlog = await showsArticles();
  const t = getT();
  const page = tr(legalPages[path]);
  return <>
    <SiteHeader />
    <main id="main-content" className={`page-frame ${styles.page}`} data-page="legal">
      <article className={styles.wrap}>
        <h1>{page.title}.</h1>
        <p className={styles.lead}>{page.lead}</p>
        {page.sections.filter(section => legalApplies(section.when)).map(section => <section key={section.title}>
          <h2>{section.title}</h2>
          {section.facts && <dl>{section.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value.href ? <a href={value.href} dir="ltr">{value.label}</a> : value}</dd></div>)}</dl>}
          {section.paragraphs?.filter(item => legalApplies(item.when)).map(item => item.text ?? item).map(text => <p key={text}>{text}</p>)}
          {section.items && <ul>{section.items.filter(item => (showBlog || !item.blog) && legalApplies(item.when)).map(item => item.text ?? item).map(text => <li key={text}>{text}</li>)}</ul>}
          {section.contact && <p><a href="mailto:contact@clevr-agency.com">contact@clevr-agency.com</a></p>}
        </section>)}
        <nav className={styles.others} aria-label={t('Pages légales')}>{legalLinks.filter(([href]) => href !== path).map(([href, label]) => <Link key={href} href={href}>{t(label)}</Link>)}</nav>
        <p className={styles.date}>{t('Mise à jour :')} {t(legalUpdated)}.</p>
        {t('legal-reference') !== 'legal-reference' && <p className={styles.date}>{t('legal-reference')}</p>}
      </article>
      <SiteFooter />
    </main>
  </>;
}
