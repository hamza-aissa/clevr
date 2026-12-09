import Link from 'next/link';

const footerLinks = {
  about: [
    ['/work', 'Projets'],
    ['/blog', 'Actualités']
  ],
  contact: [
    ['/work', 'Projets'],
    ['/about', 'Agence'],
    ['/blog', 'Actualités'],
    ['/contact', 'Contact']
  ],
  news: [
    ['/work', 'Projets'],
    ['/about', 'Agence']
  ],
  work: [
    ['/about', 'Agence'],
    ['/blog', 'Actualités']
  ],
  project: [
    ['/work', 'Tous les projets'],
    ['/about', 'Agence']
  ]
};

export default function SiteFooter({ variant }) {
  if (variant === 'home') {
    return (
      <footer className="home-footer flex justify-between items-center py-[28px] px-[0] gap-[30px] [border-top:1px_solid_#ffffff30] mobile:flex-wrap mobile:gap-[22px] [&>span]:text-[11px] [&>span]:text-[color:#ffffffa6] [&>div]:text-[11px] [&>div]:text-[color:#ffffffa6] [&>div]:flex [&>div]:gap-[25px] mobile:[&>div]:w-full mobile:[&>div]:justify-between [&_a:hover]:[text-decoration:underline] [&_a:hover]:[text-underline-offset:5px]">
        <Link aria-label="Clevr, accueil" className="wordmark tracking-[-.09em] [.page-footer_&]:text-ink mobile:[.page-footer_&]:col-[1/-1]" href="/">
          CLEVR.
        </Link>
        <span>Tunis, Tunisie · © 2026</span>
        <div>
          <a href="tel:+21628762120">+216 28 762 120</a>
          <a href="https://www.instagram.com/clevr.agency/" rel="noreferrer" target="_blank">
            Instagram
          </a>
        </div>
      </footer>
    );
  }

  return (
    <footer className="page-footer grid grid-cols-[1fr_1fr_auto] items-end pt-[65px] pb-[28px] [background:var(--black)] text-[color:#ffffff94] text-[12px] px-[6vw] gap-[30px] mobile:grid-cols-[1fr_auto] mobile:pt-[50px] mobile:pb-[24px] [&>div]:flex [&>div]:gap-[28px] [.contact-page_&]:col-[1/-1]">
      <Link className="wordmark tracking-[-.09em] [.page-footer_&]:text-ink mobile:[.page-footer_&]:col-[1/-1]" href="/">
        CLEVR.
      </Link>
      <div>
        {(footerLinks[variant] ?? footerLinks.project).map(([href, label]) => (
          <Link href={href} key={href}>
            {label}
          </Link>
        ))}
        {variant !== 'project' && (
          <a href="https://www.instagram.com/clevr.agency/" rel="noreferrer" target="_blank">
            Instagram
          </a>
        )}
      </div>
      <span>Tunis · © 2026</span>
    </footer>
  );
}
