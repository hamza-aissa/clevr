import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/layout/site-header.jsx';
import SiteFooter from '../../../components/layout/site-footer.jsx';
import ServiceReveal from '../../../components/services/service-reveal.jsx';
import { getService, getServiceHref, servicePhases, services } from '../../../content/services.js';
import styles from './service.module.css';

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(service => ({ slug: service.id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  return service ? { title: `${service.title} | Services Clevr Agency`, description: service.description } : {};
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const phase = servicePhases.find(item => item.id === service.phase);
  const related = services.filter(item => item.id !== service.id && item.phase === service.phase);

  return (
    <>
      <SiteHeader />
      <main id="main-content" className={`page-frame ${styles.page}`} data-page="service">
        <section className={`${styles.wrap} ${styles.hero}`} aria-labelledby="service-title">
          <Link className={styles.back} href="/#services">Nos services</Link>
          <div className={styles.intro}>
            <div>
              <p className={styles.phase}>{phase.title} · {phase.description}</p>
              <h1 id="service-title">{service.title}</h1>
            </div>
            <p className={styles.benefit}>{service.benefit}</p>
          </div>
          <div className={styles.heroVisual}>
            {service.image ? (
              <img src={service.image.src} alt={service.image.alt} width="1280" height="720"
                style={{ objectPosition: service.image.position }} fetchPriority="high" decoding="async" />
            ) : (
              <div className={styles.art} aria-hidden="true">{service.art.words.map(word => <span key={word}>{word}</span>)}</div>
            )}
          </div>
        </section>
        <section className={`${styles.wrap} ${styles.scope}`} aria-labelledby="service-scope-title">
          <div>
            <h2 id="service-scope-title">Ce que nous<br />construisons avec vous.</h2>
            <p className={styles.description}>{service.description}</p>
            <Link className="home-button" href={`/contact?service=${service.id}`}>{service.cta}</Link>
          </div>
          <ServiceReveal className={styles.deliverables}>
            <h3>Ce que comprend ce service</h3>
            <ul>{service.deliverables.map(item => <li key={item}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"><path d="m5 12 4 4L19 6" /></svg>
              {item}
            </li>)}</ul>
            <p>Un service précis ou un accompagnement complet : le périmètre se définit ensemble, à partir de votre besoin.</p>
          </ServiceReveal>
        </section>
        {service.project && <section className={`${styles.wrap} ${styles.project}`} aria-labelledby="service-project-title">
          <div>
            <h2 id="service-project-title">Du concret,<br />dans nos projets.</h2>
            <p>{service.project.context}</p>
          </div>
          <Link className={styles.projectLink} href={`/work/${service.project.slug}`}>
            <span>{service.project.name}</span>
            <span>Découvrir le projet <span aria-hidden="true">↗</span></span>
          </Link>
        </section>}
        <section className={`${styles.wrap} ${styles.related}`} aria-labelledby="service-related-title">
          <div className={styles.relatedHeading}>
            <h2 id="service-related-title">Pour aller plus loin.</h2>
            <Link className="home-text-link" href="/faq">Vos questions, nos réponses</Link>
          </div>
          <div className={styles.relatedGrid}>{related.map(item => (
            <Link key={item.id} href={getServiceHref(item)} className={styles.relatedCard}>
              <h3>{item.title}</h3><p>{item.benefit}</p><span>Découvrir le service</span>
            </Link>
          ))}</div>
        </section>
        <section className={styles.contact} aria-labelledby="service-contact-title">
          <div className={`${styles.wrap} ${styles.contactInner}`}>
            <h2 id="service-contact-title">Et si on parlait<br />de votre projet ?</h2>
            <div><p>Votre activité, votre idée, ce que vous aimeriez créer. Le premier échange nous permet de préciser votre besoin.</p>
              <Link className="home-button" href={`/contact?service=${service.id}`}>{service.cta}</Link>
            </div>
          </div>
        </section>
        <SiteFooter />
      </main>
    </>
  );
}
