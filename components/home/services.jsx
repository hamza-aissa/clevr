'use client';

import { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { services } from '../../content/services.js';

export default function HomeServices() {
  return (
    <section className="home-services" id="services" aria-labelledby="services-title">
      <div className="home-services-intro home-wrap home-section-heading">
        <h2 id="services-title">Nos services,<br />à votre mesure.</h2>
        <div>
          <p className="home-services-lead">Un besoin précis ou un accompagnement complet.</p>
          <p>De la stratégie à la diffusion, nous intervenons là où votre projet en a besoin. Chaque service peut aussi faire partie d’un travail de bout en bout.</p>
          <a className="home-text-link" href="/contact?service=accompagnement">Parlons de votre accompagnement</a>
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
  const scale = useTransform(scrollYProgress, [0, 1], [1.06, 1]);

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
    <article ref={panel} className="home-service-panel" style={{ zIndex: index + 1 }}
      aria-labelledby={`service-title-${service.id}`} onFocusCapture={revealFocusedPanel}>
      <div className="home-service-inner home-wrap">
        <div className="home-service-copy">
          <h3 id={`service-title-${service.id}`} tabIndex={-1}>{service.title}</h3>
          <p className="home-service-benefit">{service.benefit}</p>
          <p className="home-service-description">{service.description}</p>
          <ul className="home-service-deliverables" aria-label={`Ce que comprend le service ${service.title}`}>
            {service.deliverables.map(item => <li key={item}>{item}</li>)}
          </ul>
          <a className="home-button home-service-cta" href={`/contact?service=${service.id}`}>{service.cta}</a>
        </div>
        <figure className="home-service-figure">
          <motion.div className={`home-service-art${service.art ? ' home-service-art-type' : ''}`}
            style={{ clipPath }}>
            {service.image ? (
              <motion.img src={service.image.src} alt={service.image.alt} loading="lazy" decoding="async"
                width="1000" height="1200" style={{ scale, objectPosition: service.image.position }} />
            ) : (
              <div className="home-service-art-words" aria-hidden="true">{service.art.words.map(word => <span key={word}>{word}</span>)}</div>
            )}
          </motion.div>
          {service.project && <figcaption>
            <p>{service.project.context}</p>
            <a href={`/work/${service.project.slug}`}>Découvrir le projet {service.project.name}</a>
          </figcaption>}
        </figure>
      </div>
    </article>
    </>
  );
}
