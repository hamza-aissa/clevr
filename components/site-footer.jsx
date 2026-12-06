import Link from 'next/link';

const footerLinks = {
  about: [
    ['/work.html', 'Projets'],
    ['/blog', 'Journal']
  ],
  contact: [
    ['/work.html', 'Projets'],
    ['/about.html', 'Agence'],
    ['/blog', 'Journal'],
    ['/contact.html', 'Contact']
  ],
  news: [
    ['/work.html', 'Projets'],
    ['/about.html', 'Agence']
  ],
  work: [
    ['/about.html', 'Agence'],
    ['/blog', 'Journal']
  ],
  project: [
    ['/work.html', 'Tous les projets'],
    ['/about.html', 'Agence']
  ]
};

export default function SiteFooter({ variant }) {
  if (variant === 'home') {
    return (
      <footer className="home-footer">
        <Link aria-label="Clevr, accueil" className="wordmark" href="/">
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
    <footer className="page-footer">
      <Link className="wordmark" href="/">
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
