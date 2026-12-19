import Link from 'next/link';
import { Plus } from 'lucide-react';
import { notFound, permanentRedirect } from 'next/navigation';
import SiteHeader from '../../../components/layout/site-header.jsx';
import SiteFooter from '../../../components/layout/site-footer.jsx';
import MediaTile from '../../../components/portfolio/media-tile.jsx';
import Rail from '../../../components/ui/rail.jsx';
import ServiceFan from '../../../components/services/service-fan.jsx';
import { getService, getServiceHref, services } from '../../../content/services.js';
import { serviceDetails } from '../../../content/service-details.js';
import { featuredCases } from '../../../content/featured-cases.js';
import { getPublishedProjects, getListedProjects } from '../../../lib/cms.js';
import { getProjectMedia } from '../../../lib/portfolio.js';
import styles from '../../../components/services/service-page.module.css';
import { getPageMetadata, getServiceShareImage, serviceTitles } from '../../../lib/page-seo.js';
import { getServiceGraph } from '../../../lib/structured-data.js';
import StructuredData from '../../../components/ui/structured-data.jsx';

export const dynamicParams = false;
export const dynamic = 'force-dynamic';
export function generateStaticParams() {
  return [...services.map(service => ({ slug: service.id })), { slug: 'analyse' }, { slug: 'amelioration' }];
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  return service ? getPageMetadata({ path: getServiceHref(service), title: serviceTitles[service.id], description: `${serviceDetails[service.id].intro} Devis gratuit, réponse en moins de 24 h.`, image: getServiceShareImage(service.id), imageAlt: `${service.title}, un service de Clevr Agency` }) : {};
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  if (['analyse', 'amelioration'].includes(slug)) permanentRedirect('/services/suivi-optimisation');
  const service = getService(slug);
  if (!service) notFound();
  const detail = serviceDetails[service.id];
  const projects = getListedProjects(await getPublishedProjects());
  // Only work whose project is still published in the CMS is shown.
  const media = projects.flatMap(getProjectMedia);
  const work = detail.work.map(src => media.find(item => item.src === src)).filter(Boolean);
  const hero = work.slice(0, 3);
  const gallery = work.slice(3);
  const studyProject = projects.find(project => project.slug === detail.caseStudy);
  const study = studyProject && featuredCases[studyProject.slug];
  const inquiryHref = `/contact?service=${service.id}`;
  const position = services.indexOf(service);
  const next = services[(position + 1) % services.length];

  return <>
    <StructuredData data={getServiceGraph(service, detail.intro, getServiceHref(service))} />
    <SiteHeader />
    <main id="main-content" className={`page-frame ${styles.page}`} data-page="service">
      <header className={styles.hero} data-tone={detail.tone} style={{ background: detail.background }}>
        <div className={`${styles.wrap} ${styles.heroGrid}`}>
          <div>
            <p className={styles.step}><Link href="/#services">Nos services</Link><i aria-hidden="true" /><span>{String(position + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span></p>
            <h1>{service.title}</h1>
            <p className={styles.benefit}>{service.benefit}</p>
            <p className={styles.intro}>{detail.intro}</p>
            <div className={styles.actions}>
              <Link className="home-button" href={inquiryHref}>{service.cta}</Link>
              <a className={styles.textLink} href="#service-scope">Ce que vous recevez</a>
            </div>
          </div>
          {hero.length > 0 && <ServiceFan items={hero} />}
        </div>
      </header>

      <section className={`${styles.wrap} ${styles.section}`} id="service-scope" aria-labelledby="service-scope-title">
        <div className={styles.heading}><h2 id="service-scope-title">Ce que vous recevez.</h2><p>{detail.fit}</p></div>
        <Rail className={styles.scope}>{detail.scope.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.body}</p></li>)}</Rail>
      </section>

      {gallery.length > 0 && <section className={styles.gallery} aria-labelledby="service-work-title">
        <div className={styles.wrap}>
          <div className={styles.heading}><h2 id="service-work-title">{detail.workTitle ?? 'Déjà fait pour nos clients.'}</h2>
            <Link className={styles.textLink} href="/work">Toutes nos réalisations</Link></div>
          <Rail data-rail-media>{gallery.map(item => <li key={item.src}><MediaTile item={item} sizes="(max-width: 800px) 74vw, 25vw" /></li>)}</Rail>
        </div>
      </section>}

      <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="service-method-title">
        <div className={styles.heading}><h2 id="service-method-title">Comment ça se passe.</h2><p><strong>Pour commencer.</strong> {detail.preparation}</p></div>
        <Rail as="ol" className={styles.method}>
          <li><span aria-hidden="true">1</span><h3>Vous nous écrivez</h3><p>Réponse en moins de 24 h. Devis gratuit après un premier échange.</p></li>
          {detail.process.map((item, index) => <li key={item.title}><span aria-hidden="true">{index + 2}</span><h3>{item.title}</h3><p>{item.body}</p></li>)}
        </Rail>
      </section>

      {study && <section className={styles.wrap} aria-label="Un projet lié à ce service"><Link className={styles.study} href={`/work/${studyProject.slug}`}>
        <span>{study.label ?? 'Étude de cas'} · {studyProject.name}</span><strong>{study.title}</strong><em>{study.label ? 'Voir le projet' : 'Lire l’étude de cas'} <span aria-hidden="true">→</span></em>
      </Link></section>}

      <section className={`${styles.wrap} ${styles.section} ${styles.questions}`} aria-labelledby="service-faq-title">
        <h2 id="service-faq-title">Vos questions.</h2>
        <div>{detail.faqs.map(item => <details key={item.question}><summary>{item.question}<Plus aria-hidden="true" size={22} strokeWidth={1.8} /></summary><p>{item.answer}</p></details>)}</div>
      </section>

      <section className={styles.cta} aria-labelledby="service-contact-title"><div className={styles.wrap}>
        <h2 id="service-contact-title">{detail.inquiry.title}</h2><p>{detail.inquiry.body}</p>
        <Link className="home-button" href={inquiryHref}>{service.cta}</Link>
      </div></section>

      <nav className={`${styles.wrap} ${styles.related}`} aria-label="Nos services">
        <div>{services.map(item => <Link key={item.id} href={getServiceHref(item)} aria-current={item.id === service.id ? 'page' : undefined}>{item.title}</Link>)}</div>
        <Link className={styles.next} href={getServiceHref(next)}><small>Service suivant</small>{next.title} <span aria-hidden="true">→</span></Link>
      </nav>
      <SiteFooter />
    </main>
  </>;
}
