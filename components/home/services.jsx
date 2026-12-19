'use client';

import Link, { Arrow, useT } from '../i18n.jsx';
import { useEffect, useRef } from 'react';
import { getServiceHref, services } from '../../content/services.js';

// One background per panel breaks the page as the panels stack:
// white, sage, deep green, black, grey-green, sage.
const themes = [
  { bg: '#ffffff', tone: 'light' },
  { bg: '#dce3de', tone: 'light' },
  { bg: '#17342e', tone: 'dark' },
  { bg: '#0b0d0c', tone: 'dark' },
  { bg: '#9aa8a1', tone: 'light' },
  { bg: '#dce3de', tone: 'light' },
];

export default function HomeServices() {
  const t = useT();
  return (
    <section className="home-services" id="services" aria-labelledby="services-title">
      <div className="home-services-intro home-wrap home-section-heading">
        <h2 id="services-title">{t('Nos services.')}</h2>
        <div>
          <p className="home-services-lead">{t('Un service ou les six : vous choisissez.')}</p>
          <Link className="home-button" href="/contact?service=accompagnement">{t('Demander un devis gratuit')}</Link>
        </div>
      </div>
      {services.map((service, index) => <ServicePanel key={service.id} service={service} index={index} />)}
    </section>
  );
}

function ServicePanel({ service, index }) {
  const t = useT();
  const panel = useRef(null);
  const arrival = useRef(null);
  const theme = themes[index % themes.length];
  const step = String(index + 1).padStart(2, '0');
  const total = String(services.length).padStart(2, '0');

  useEffect(() => {
    const element = panel.current;
    const observer = new ResizeObserver(([entry]) => {
      const height = entry.borderBoxSize?.[0]?.blockSize ?? element.getBoundingClientRect().height;
      element.style.setProperty('--service-height', `${height}px`);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  function revealFocusedPanel(event) {
    if (!event.target.matches(':focus-visible')) return;
    const origin = arrival.current;
    if (!origin) return;
    // Re-enter the panel's own scroll position before revealing its focused link.
    // Raising its z-index alone would leave keyboard and visual reading order apart.
    const top = parseFloat(getComputedStyle(origin.closest('.home-services')).getPropertyValue('--home-service-nav-top'));
    window.scrollTo({ top: origin.getBoundingClientRect().top + window.scrollY - top, behavior: 'instant' });
    const bounds = event.target.getBoundingClientRect();
    if (bounds.bottom > window.innerHeight - 24) {
      window.scrollBy({ top: bounds.bottom - window.innerHeight + 24, behavior: 'instant' });
    }
  }

  return (
    <>
    <div className="home-service-marker" id={`service-${service.id}`} aria-hidden="true" ref={arrival} />
    <article ref={panel} className="home-service-panel" data-tone={theme.tone} style={{ zIndex: index + 1, '--panel-bg': theme.bg }}
      aria-labelledby={`service-title-${service.id}`} onFocusCapture={revealFocusedPanel}>
      <div className="home-service-inner home-wrap">
        <p className="home-service-step">
          <span className="sr-only">{t('Service {number} sur {total}', { number: index + 1, total: services.length })}</span>
          <span aria-hidden="true">{step}</span><i aria-hidden="true" /><small aria-hidden="true">/ {total}</small>
        </p>
        <h3 id={`service-title-${service.id}`} tabIndex={-1} data-one-line={service.id === 'scripts-scenarios' || undefined}>{t(service.title)}</h3>
        <p className="home-service-benefit">{t(service.benefit)}</p>
        <p className="home-service-description">{t(service.description)}</p>
        <ul className="home-service-deliverables" aria-label={t('Ce que comprend le service {service}', { service: t(service.title) })}>
          {service.deliverables.map(item => <li key={item}>{t(item)}</li>)}
        </ul>
        <div className="home-service-actions">
          <Link className="home-button home-service-cta" href={`/contact?service=${service.id}`}>{t(service.cta)}</Link>
          {service.project && <Link className="home-service-project" href={`/work/${service.project.slug}`}>{t('Voir le projet')} {service.project.name}</Link>}
        </div>
        {/* Phones only: the panel keeps its title and its promise, the rest is one tap away. */}
        <Link className="home-service-more" href={getServiceHref(service)}>{t('Découvrir')}<span className="sr-only"> {t(service.title)}</span> <Arrow /></Link>
      </div>
    </article>
    </>
  );
}
