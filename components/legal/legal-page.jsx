import Link from 'next/link';
import SiteHeader from '../layout/site-header.jsx';
import SiteFooter from '../layout/site-footer.jsx';
import { hasPublishedArticles } from '../../lib/blog-visibility.js';
import { legalLinks, legalPages, legalUpdated } from '../../content/legal.js';
import { getPageMetadata } from '../../lib/page-seo.js';
import styles from './legal-page.module.css';

export function getLegalMetadata(path) {
  const { title, description } = legalPages[path];
  return getPageMetadata({ path, title: `${title} | Clevr Agency`, description });
}

export default async function LegalPage({ path }) {
  const showBlog = await hasPublishedArticles();
  const page = legalPages[path];
  return <>
    <SiteHeader />
    <main id="main-content" className={`page-frame ${styles.page}`} data-page="legal">
      <article className={styles.wrap}>
        <h1>{page.title}.</h1>
        <p className={styles.lead}>{page.lead}</p>
        {page.sections.map(section => <section key={section.title}>
          <h2>{section.title}</h2>
          {section.facts && <dl>{section.facts.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value.href ? <a href={value.href}>{value.label}</a> : value}</dd></div>)}</dl>}
          {section.paragraphs?.map(text => <p key={text}>{text}</p>)}
          {section.items && <ul>{section.items.filter(item => showBlog || !item.blog).map(item => item.text ?? item).map(text => <li key={text}>{text}</li>)}</ul>}
          {section.contact && <p><a href="mailto:contact@clevr-agency.com">contact@clevr-agency.com</a></p>}
        </section>)}
        <nav className={styles.others} aria-label="Pages légales">{legalLinks.filter(([href]) => href !== path).map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        <p className={styles.date}>Mise à jour : {legalUpdated}.</p>
      </article>
      <SiteFooter />
    </main>
  </>;
}
