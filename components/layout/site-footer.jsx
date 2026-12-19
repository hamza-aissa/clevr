import { services as serviceOffers } from '../../content/services.js';
import { hasPublishedArticles } from '../../lib/blog-visibility.js';
import NewsletterForm from '../newsletter/newsletter-form.jsx';
import Link from 'next/link';
import { legalLinks } from '../../content/legal.js';
import styles from './site-footer.module.css';
import BrandLogo from '../ui/brand-logo.jsx';

const navigation = [
  ['/', 'Accueil'],
  ['/work', 'Projets'],
  ['/about', 'Agence'],
  ['/blog', 'Actualités'],
  ['/faq', 'FAQ'],
];

const services = serviceOffers.map(service => [`/services/${service.id}`, service.title]);

export default async function SiteFooter() {
  const showBlog = await hasPublishedArticles();
  return (
    <footer className={styles.footer}>
      <div className={styles.panel}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <Link href="/" className={styles.logo} aria-label="Clevr, accueil"><BrandLogo /></Link>
            <p>Agence de croissance digitale à La Marsa. Stratégie, tournage, montage, publication.</p>
            <a className={styles.social} href="https://www.instagram.com/clevr.agency/" target="_blank" rel="noreferrer">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r=".75" fill="currentColor" stroke="none" />
              </svg>
              Instagram<span className="sr-only"> (nouvel onglet)</span>
            </a>
          </div>
          <div className={styles.columns}>
            <div>
              <h2>Explorer</h2>
              <ul>{navigation.filter(([href]) => showBlog || href !== '/blog').map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
            </div>
            <div>
              <h2>Nos services</h2>
              <ul>{services.map(([href, label]) => <li key={href}><Link href={href}>{label}</Link></li>)}</ul>
              <Link href="/contact" className={styles.serviceContact}>Demander un devis gratuit</Link>
            </div>
            <div className={styles.contact}>
              <h2>Contact</h2>
              <ul>
                <li><a href="mailto:contact@clevr-agency.com">contact@clevr-agency.com</a></li>
                <li><a href="tel:+21628762120">+216 28 762 120</a></li>
                <li><a href="https://wa.me/21628762120" target="_blank" rel="noreferrer">WhatsApp<span className="sr-only"> (nouvel onglet)</span></a></li>
                <li><Link href="/contact">Nous écrire</Link></li>
              </ul>
              <p>La Marsa, Tunisie</p>
            </div>
          </div>
        </div>
        <section className={styles.newsletter} id="newsletter" aria-labelledby="newsletter-title">
          <div><h2 id="newsletter-title">Nos conseils vidéo, par email.</h2><p>Idées de contenus et coulisses de nos tournages.</p></div>
          <NewsletterForm />
        </section>
        <div className={styles.signature} aria-hidden="true"><BrandLogo outlined /></div>
        {/* Last line of every page: copyright and legal pages. */}
        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} Clevr Agency. Tous droits réservés.</p>
          <nav aria-label="Pages légales">{legalLinks.map(([href, label]) => <Link key={href} href={href}>{label}</Link>)}</nav>
        </div>
      </div>
    </footer>
  );
}
