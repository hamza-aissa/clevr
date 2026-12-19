import Link from '../i18n.jsx';
import { getT, showsArticles } from '../../lib/i18n.js';
import SiteHeader from '../layout/site-header.jsx';
import SiteFooter from '../layout/site-footer.jsx';
import styles from './not-found.module.css';

export const getMetadata = locale => ({ title: getT(locale)('Page introuvable | Clevr Agency'), robots: { index: false } });

const shortcuts = [
  { href: '/work', label: 'Nos projets' },
  { href: '/services/strategie', label: 'Nos services' },
  { href: '/blog', label: 'Actualités' },
  { href: '/contact', label: 'Nous écrire' },
];

export default async function NotFound() {
  const t = getT();
  const showBlog = await showsArticles();
  return (
    <main id="main-content" className="page-frame inner-page [background:var(--surface)]" data-page="not-found">
      <SiteHeader />
      <section className={`home-wrap ${styles.section}`} aria-labelledby="not-found-title">
        <p className={styles.code}>{t('Erreur 404')}</p>
        <h1 id="not-found-title" className={styles.title}>{t('Cette page n’existe pas')}<span>.</span></h1>
        <p className={styles.lead}>
          {t('Le lien est peut-être ancien, ou l’adresse contient une faute de frappe. Le reste du site, lui, est bien là.')}
        </p>
        <div className={styles.actions}>
          <Link className="home-button" href="/">{t('Retour à l’accueil')}</Link>
          <Link className={styles.secondary} href="/contact">{t('Demander un devis gratuit')}</Link>
        </div>
        <nav className={styles.shortcuts} aria-label={t('Pages utiles')}>
          {shortcuts.filter(({ href }) => showBlog || href !== '/blog').map(item => <Link key={item.href} href={item.href}>{t(item.label)}</Link>)}
        </nav>
      </section>
      <SiteFooter />
    </main>
  );
}
