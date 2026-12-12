'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'motion/react';
import { servicePhases, services } from '../../content/services.js';

export default function HomeServices() {
  const markers = useRef(new Map());
  const section = useRef(null);
  const navigation = useRef(null);
  const navigationSlot = useRef(null);
  const [activePhase, setActivePhase] = useState(servicePhases[0].id);
  const progress = useMotionValue(0);
  useMotionValueEvent(progress, 'change', value => {
    const phaseIndex = Math.min(servicePhases.length - 1, Math.max(0, Math.floor(value * servicePhases.length + .001)));
    setActivePhase(servicePhases[phaseIndex].id);
  });
  useEffect(() => {
    let frame;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      const position = window.scrollY;
      const navTop = parseFloat(getComputedStyle(section.current).getPropertyValue('--home-service-nav-top'));
      const navHeight = navigation.current.getBoundingClientRect().height;
      const navBottom = navTop + navHeight;
      const pinned = navigationSlot.current.getBoundingClientRect().top <= navTop;
      // Keep the bar above the slides.
      navigation.current.toggleAttribute('data-pinned', pinned);
      const starts = servicePhases.map(phase => {
        const marker = markers.current.get(phase.firstService);
        return marker ? marker.getBoundingClientRect().top + position - navBottom : 0;
      });
      const lastMarker = markers.current.get(services.at(-1).id);
      if (!lastMarker) return;
      const end = Math.max(starts.at(-1) + 1,
        lastMarker.getBoundingClientRect().top + position + lastMarker.nextElementSibling.offsetHeight - window.innerHeight);
      let phaseIndex = 0;
      for (let index = 1; index < starts.length; index++) {
        // Anchor scrolling may round a fractional marker to a whole CSS pixel.
        if (position >= starts[index] - 1) phaseIndex = index;
      }
      const phaseEnd = starts[phaseIndex + 1] ?? end;
      const local = Math.max(0, Math.min(1, (position - starts[phaseIndex]) / Math.max(1, phaseEnd - starts[phaseIndex])));
      const value = (phaseIndex + local) / servicePhases.length;
      progress.set(value);
      navigation.current.toggleAttribute('data-complete', value >= 1);
      const panels = [...section.current.querySelectorAll('.home-service-panel')];
      const clipTops = panels.map(panel => pinned && value < 1 ? Math.max(0, navBottom - panel.getBoundingClientRect().top) : 0);
      panels.forEach((panel, index) => panel.style.setProperty('--service-clip-top', `${clipTops[index]}px`));
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    const navObserver = new ResizeObserver(([entry]) => {
      const height = entry.borderBoxSize?.[0]?.blockSize ?? navigation.current.getBoundingClientRect().height;
      section.current.style.setProperty('--home-service-nav-height', `${height}px`);
      schedule();
    });
    const sectionObserver = new ResizeObserver(schedule);
    navObserver.observe(navigation.current);
    sectionObserver.observe(section.current);
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    preference.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      navObserver.disconnect();
      sectionObserver.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      preference.removeEventListener('change', schedule);
    };
  }, [progress]);

  function goToPhase(event, serviceId) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const marker = markers.current.get(serviceId);
    if (!marker) return;
    event.preventDefault();
    window.history.replaceState(null, '', `#service-${serviceId}`);
    if (event.detail === 0) marker.nextElementSibling.querySelector('h3')?.focus({ preventScroll: true });
    const navBottom = parseFloat(getComputedStyle(section.current).getPropertyValue('--home-service-nav-top')) + navigation.current.offsetHeight;
    window.scrollTo({ top: marker.getBoundingClientRect().top + window.scrollY - navBottom, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  return (
    <section ref={section} className="home-services" id="services" aria-labelledby="services-title">
      <div className="home-services-intro home-wrap home-section-heading">
        <h2 id="services-title">Nos services,<br />à votre mesure.</h2>
        <div>
          <p className="home-services-lead">Un besoin précis ou un accompagnement complet.</p>
          <p>De la stratégie à la diffusion, nous intervenons là où votre projet en a besoin. Chaque service peut aussi faire partie d’un travail de bout en bout.</p>
          <a className="home-text-link" href="/contact?service=accompagnement">Parlons de votre accompagnement</a>
        </div>
      </div>
      <div ref={navigationSlot} className="home-service-navigation-slot">
      <nav ref={navigation} className="home-service-navigation" aria-label="Les trois phases de nos services">
        <div className="home-wrap">
          <div className="home-service-phase-links">
            {servicePhases.map(phase => (
              <a key={phase.id} id={`services-phase-${phase.id}`} href={`#service-${phase.firstService}`}
                aria-current={activePhase === phase.id ? 'location' : undefined}
                onClick={event => goToPhase(event, phase.firstService)}>
                <span>{phase.title}</span><small>{phase.description}</small>
              </a>
            ))}
          </div>
          <div className="home-service-progress" aria-hidden="true">
            <motion.span style={{ scaleX: progress }} />
          </div>
        </div>
      </nav>
      </div>
      {services.map((service, index) => <ServicePanel key={service.id} service={service} index={index} markers={markers} />)}
    </section>
  );
}

function ServicePanel({ service, index, markers }) {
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
    const nav = origin.closest('.home-services').querySelector('nav');
    const navBottom = parseFloat(getComputedStyle(nav).getPropertyValue('--home-service-nav-top')) + nav.offsetHeight;
    window.scrollTo({ top: origin.getBoundingClientRect().top + window.scrollY - navBottom, behavior: 'instant' });
    const bounds = event.target.getBoundingClientRect();
    if (bounds.bottom > window.innerHeight - 24) {
      window.scrollBy({ top: bounds.bottom - window.innerHeight + 24, behavior: 'instant' });
    }
  }

  return (
    <>
    <div className="home-service-marker" id={`service-${service.id}`} aria-hidden="true" ref={node => {
      arrival.current = node;
      if (node) markers.current.set(service.id, node); else markers.current.delete(service.id);
    }} />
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
