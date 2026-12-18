'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { services } from '../../content/services.js';
import ServiceIllustration from './service-illustrations.jsx';

// One background per panel breaks the white page as the panels stack:
// cream, sage, deep green, black, grey-green, brand green.
const themes = [
  { bg: '#f4f1e9', tone: 'light' },
  { bg: '#dce3de', tone: 'light' },
  { bg: '#17342e', tone: 'dark' },
  { bg: '#0b0d0c', tone: 'dark' },
  { bg: '#9aa8a1', tone: 'light' },
  { bg: '#174c38', tone: 'dark' },
];

export default function HomeServices() {
  return (
    <section className="home-services" id="services" aria-labelledby="services-title">
      <div className="home-services-intro home-wrap home-section-heading">
        <h2 id="services-title">Nos services.</h2>
        <div>
          <p className="home-services-lead">Un service ou les six : vous choisissez.</p>
          <a className="home-button" href="/contact?service=accompagnement">Demander un devis gratuit</a>
        </div>
      </div>
      {services.map((service, index) => <ServicePanel key={service.id} service={service} index={index} />)}
    </section>
  );
}

function ServicePanel({ service, index }) {
  const panel = useRef(null);
  const arrival = useRef(null);
  const { scrollYProgress } = useScroll({ target: arrival, offset: ['start end', 'start start'] });
  const clipPath = useTransform(scrollYProgress, [0, 1], ['inset(10% 0% round 16px)', 'inset(0% 0% round 16px)']);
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
        <div className="home-service-copy">
          <p className="home-service-step" aria-label={`Service ${index + 1} sur ${services.length}`}>
            <span aria-hidden="true">{step}</span><i aria-hidden="true" /><small aria-hidden="true">/ {total}</small>
          </p>
          <h3 id={`service-title-${service.id}`} tabIndex={-1}>{service.title}</h3>
          <p className="home-service-benefit">{service.benefit}</p>
          <p className="home-service-description">{service.description}</p>
          <ul className="home-service-deliverables" aria-label={`Ce que comprend le service ${service.title}`}>
            {service.deliverables.map(item => <li key={item}>{item}</li>)}
          </ul>
          <a className="home-button home-service-cta" href={`/contact?service=${service.id}`}>{service.cta}</a>
        </div>
        <figure className="home-service-figure">
          <motion.div className={`home-service-art${service.art ? ' home-service-art-type' : ' home-service-art-illustration'}`}
            style={{ clipPath }}>
            {service.illustration ? (
              <ServiceIllustration id={service.id} />
            ) : (
              <div className="home-service-art-words" aria-hidden="true">{service.art.words.map(word => <span key={word}>{word}</span>)}</div>
            )}
          </motion.div>
          {service.project && <figcaption>
            {service.project.context && <p>{service.project.context}</p>}
            <a href={`/work/${service.project.slug}`}>Voir le projet {service.project.name}</a>
          </figcaption>}
        </figure>
      </div>
    </article>
    </>
  );
}
