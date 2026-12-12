'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const links = [
  { href: '/work', label: 'Projets' },
  { href: '/about', label: 'Agence' },
  { href: '/blog', label: 'Actualités' },
  { href: '/contact', label: 'Contact' }
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuButton = useRef(null);
  const isBlogRoute = pathname === '/blog' || pathname.startsWith('/blog/');

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = event => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [isOpen]);

  return (
    <header className="nav-shell fixed z-[70] top-[18px] left-0 right-0 pointer-events-none py-[0] px-[2vw] mobile:top-[12px] mobile:px-[3vw]">
      <div className={isOpen ? "nav-bar is-open w-[min(980px,100%)] min-h-[62px] pr-[9px] pl-[21px] grid grid-cols-[1fr_auto_1fr] items-center rounded-[999px] [background:#ffffffed] [box-shadow:0_8px_28px_#0000000f] pointer-events-auto text-foreground py-[7px] my-[0] mx-[auto] gap-[34px] [border:1px_solid_var(--line-dark)] mobile:min-h-[58px] mobile:pr-[8px] mobile:pl-[18px] mobile:grid-cols-[1fr_auto] mobile:py-[8px] [.nav-shell.is-scrolled_&]:w-[min(880px,96%)] [.nav-shell.is-scrolled_&]:[background:#fffffff5] [.nav-shell.is-scrolled_&]:[border-color:var(--line-dark)] mobile:[&_nav]:hidden mobile:[&.is-open]:rounded-[28px] mobile:[&.is-open]:grid-rows-[auto_auto] mobile:[&.is-open]:[background:#fffffffa] mobile:[&.is-open_nav]:col-[1/-1] mobile:[&.is-open_nav]:flex mobile:[&.is-open_nav]:flex-col mobile:[&.is-open_nav]:pt-[16px] mobile:[&.is-open_nav]:pb-[8px] mobile:[&.is-open_nav]:text-[16px] mobile:[&.is-open_nav]:px-[5px] mobile:[&.is-open_nav]:gap-[0] mobile:[&.is-open_nav_a]:py-[15px] mobile:[&.is-open_nav_a]:px-[0]" : "nav-bar w-[min(980px,100%)] min-h-[62px] pr-[9px] pl-[21px] grid grid-cols-[1fr_auto_1fr] items-center rounded-[999px] [background:#ffffffed] [box-shadow:0_8px_28px_#0000000f] pointer-events-auto text-foreground py-[7px] my-[0] mx-[auto] gap-[34px] [border:1px_solid_var(--line-dark)] mobile:min-h-[58px] mobile:pr-[8px] mobile:pl-[18px] mobile:grid-cols-[1fr_auto] mobile:py-[8px] [.nav-shell.is-scrolled_&]:w-[min(880px,96%)] [.nav-shell.is-scrolled_&]:[background:#fffffff5] [.nav-shell.is-scrolled_&]:[border-color:var(--line-dark)] mobile:[&_nav]:hidden mobile:[&.is-open]:rounded-[28px] mobile:[&.is-open]:grid-rows-[auto_auto] mobile:[&.is-open]:[background:#fffffffa] mobile:[&.is-open_nav]:col-[1/-1] mobile:[&.is-open_nav]:flex mobile:[&.is-open_nav]:flex-col mobile:[&.is-open_nav]:pt-[16px] mobile:[&.is-open_nav]:pb-[8px] mobile:[&.is-open_nav]:text-[16px] mobile:[&.is-open_nav]:px-[5px] mobile:[&.is-open_nav]:gap-[0] mobile:[&.is-open_nav_a]:py-[15px] mobile:[&.is-open_nav_a]:px-[0]"}>
        <Link aria-label="Clevr, accueil" className="wordmark tracking-[-.09em] [.page-footer_&]:text-foreground mobile:[.page-footer_&]:col-[1/-1]" href="/">
          CLEVR.
        </Link>
        <button
          ref={menuButton}
          aria-controls="site-nav"
          aria-expanded={isOpen}
          className="menu-toggle hidden mobile:flex mobile:[justify-self:end] mobile:items-center mobile:rounded-[999px] mobile:[background:var(--surface)] mobile:text-black mobile:text-[11px] mobile:py-[12px] mobile:px-[15px] mobile:gap-[10px] mobile:[border:0] mobile:[&_i]:w-[6px] mobile:[&_i]:h-[6px] mobile:[&_i]:rounded-[50%] mobile:[&_i]:[background:var(--green)]"
          onClick={() => setIsOpen(open => !open)}
          type="button"
        >
          <span>{isOpen ? 'Fermer' : 'Menu'}</span>
          <i />
        </button>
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
        <Link className="nav-cta [justify-self:end] rounded-[999px] [background:var(--black)] text-ink text-[12px] font-semibold py-[14px] px-[19px] mobile:hidden [&:hover]:[background:var(--green)]" href="/contact">
          Parlons-nous
        </Link>

      </div>
    </header>
  );
}
