'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { getServiceHref, services } from '../../content/services.js';
import { WhatsappLogoIcon } from '@phosphor-icons/react/dist/csr/WhatsappLogo';
import styles from './site-header.module.css';
import BrandLogo from '../ui/brand-logo.jsx';

const links = [
  { href: '/work', label: 'Projets' },
  { href: '/about', label: 'Agence' },
  { href: '/blog', label: 'Actualités' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
];

const whatsappHref = 'https://wa.me/21628762120?text=Bonjour%20Clevr%2C%20je%20vous%20%C3%A9cris%20pour%20un%20projet.';

export default function SiteNav({ showBlog }) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const header = useRef(null);
  const menuButton = useRef(null);
  const servicesButton = useRef(null);
  const servicesList = useRef(null);

  function closeNavigation() {
    setIsOpen(false);
    setServicesOpen(false);
  }

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen && !servicesOpen) return;
    const onKey = event => {
      if (event.key !== 'Escape') return;
      if (servicesOpen) {
        setServicesOpen(false);
        servicesButton.current?.focus();
      } else {
        setIsOpen(false);
        menuButton.current?.focus();
      }
    };
    const onPointerDown = event => {
      if (!header.current?.contains(event.target)) closeNavigation();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [isOpen, servicesOpen]);

  return (<>
    <header ref={header} className={`nav-shell ${styles.shell}`} onBlurCapture={event => {
      if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeNavigation();
    }}>
      <div className={`nav-bar ${styles.bar}`} data-open={isOpen}>
        <Link aria-label="Clevr, accueil" className={styles.logo} href="/" onClick={closeNavigation}><BrandLogo /></Link>
        <button ref={menuButton} aria-controls="site-nav" aria-expanded={isOpen}
          className={styles.menuToggle} type="button" onClick={() => {
            setIsOpen(open => !open);
            setServicesOpen(false);
          }}>
          <span>{isOpen ? 'Fermer' : 'Menu'}</span><i aria-hidden="true" />
        </button>
        <nav className={styles.navigation} aria-label="Navigation principale" id="site-nav">
          <div className={styles.services}>
            <button ref={servicesButton} className={styles.servicesToggle} type="button" data-current={pathname.startsWith('/services/')}
              aria-expanded={servicesOpen} aria-controls="site-services" onClick={() => setServicesOpen(open => !open)}
              onKeyDown={event => {
                if (event.key !== 'ArrowDown') return;
                event.preventDefault();
                setServicesOpen(true);
                requestAnimationFrame(() => servicesList.current?.querySelector('a')?.focus());
              }}>
              Nos services
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={servicesOpen ? styles.chevronOpen : undefined}><path d="m6 9 6 6 6-6" /></svg>
            </button>
            <ul ref={servicesList} id="site-services" className={styles.dropdown} hidden={!servicesOpen}>
              <li><Link className={styles.overview} href="/#services" onClick={closeNavigation}>Tous nos services</Link></li>
              {services.map(service => (
                <li key={service.id}>
                  <Link href={getServiceHref(service)} aria-current={pathname === getServiceHref(service) ? 'page' : undefined} onClick={closeNavigation}>
                    <span>{service.title}</span><small>{service.benefit}</small>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {links.filter(({ href }) => showBlog || href !== '/blog').map(({ href, label }) => (
            <Link className={styles.navLink} aria-current={pathname === href || pathname.startsWith(`${href}/`) ? 'page' : undefined}
              href={href} key={href} onClick={closeNavigation}>{label}</Link>
          ))}
        </nav>
        <Link className={`nav-cta ${styles.cta}`} href="/contact" onClick={closeNavigation}>Demander un devis</Link>
      </div>
    </header>
    {/* Phones and tablets: the quote button and WhatsApp stay within thumb reach. */}
    {pathname !== '/contact' && <div className={styles.quickBar} role="group" aria-label="Nous contacter">
      <Link className={styles.quickQuote} href="/contact" onClick={closeNavigation}>Devis gratuit</Link>
      <a className={styles.quickChat} href={whatsappHref} target="_blank" rel="noreferrer"><WhatsappLogoIcon size={22} aria-hidden="true" />WhatsApp<span className="sr-only"> (nouvel onglet)</span></a>
    </div>}
  </>);
}
