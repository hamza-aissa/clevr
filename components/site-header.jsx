'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

const links = [
  { href: '/work.html', label: 'Projets' },
  { href: '/about.html', label: 'Agence' },
  { href: '/blog', label: 'Actualités' },
  { href: '/contact.html', label: 'Contact' }
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const isBlogRoute = pathname === '/blog' || pathname.startsWith('/blog/');

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className="nav-shell">
      <div className={`nav-bar${isOpen ? ' is-open' : ''}`}>
        <Link aria-label="Clevr, accueil" className="wordmark" href="/">
          CLEVR.
        </Link>
        <nav aria-label="Navigation principale" id="site-nav">
          {links.map(({ href, label }) => (
            <Link
              aria-current={pathname === href || (href === '/blog' && isBlogRoute) ? 'page' : undefined}
              href={href}
              key={href}
              onClick={() => setIsOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link className="nav-cta" href="/contact.html">
          Parlons-nous
        </Link>
        <button
          aria-controls="site-nav"
          aria-expanded={isOpen}
          className="menu-toggle"
          onClick={() => setIsOpen(open => !open)}
          type="button"
        >
          <span>{isOpen ? 'Fermer' : 'Menu'}</span>
          <i />
        </button>
      </div>
    </header>
  );
}
