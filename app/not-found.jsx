import Link from 'next/link';
import SiteHeader from '../components/layout/site-header.jsx';
import SiteFooter from '../components/layout/site-footer.jsx';
import { hasPublishedArticles } from '../lib/blog-visibility.js';
import styles from './not-found.module.css';

export const metadata = {
  title: 'Page introuvable | Clevr Agency',
  robots: { index: false },
};

const shortcuts = [
  { href: '/work', label: 'Nos projets' },
  { href: '/services/strategie', label: 'Nos services' },
  { href: '/blog', label: 'Actualités' },
  { href: '/contact', label: 'Nous écrire' },
];

export default async function NotFound() {
  const showBlog = await hasPublishedArticles();
  return (
    <main id="main-content" className="page-frame inner-page [background:var(--surface)]" data-page="not-found">
      <SiteHeader />
      <section className={`home-wrap ${styles.section}`} aria-labelledby="not-found-title">
        <p className={styles.code}>Erreur 404</p>
        <h1 id="not-found-title" className={styles.title}>Cette page n’existe pas<span>.</span></h1>
        <p className={styles.lead}>
          Le lien est peut-être ancien, ou l’adresse contient une faute de frappe. Le reste du site, lui, est bien là.
        </p>
        <div className={styles.actions}>
          <Link className="home-button" href="/">Retour à l’accueil</Link>
          <Link className={styles.secondary} href="/contact">Demander un devis gratuit</Link>
        </div>
        <nav className={styles.shortcuts} aria-label="Pages utiles">
          {shortcuts.filter(({ href }) => showBlog || href !== '/blog').map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}
        </nav>
      </section>
      <SiteFooter />
    </main>
  );
}
