import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/layout/site-header.jsx';
import SiteFooter from '../../../components/layout/site-footer.jsx';
import MediaDialog from '../../../components/portfolio/media-dialog.jsx';
import PageCta from '../../../components/ui/page-cta.jsx';
import ServiceWorkspace from '../../../components/services/service-workspace.jsx';
import ServiceEntrance from '../../../components/services/service-entrance.jsx';
import { getService, getServiceHref, servicePhases, services } from '../../../content/services.js';
import { serviceDetails } from '../../../content/service-details.js';
import { serviceWorkspace } from '../../../content/service-workspace.js';
import { getPublishedProject } from '../../../lib/cms.js';
import styles from './service.module.css';

export const dynamicParams = false;
export const dynamic = "force-dynamic";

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
  const detail = serviceDetails[slug];
  const phase = servicePhases.find(item => item.id === service.phase);
  const related = services.filter(item => item.id !== service.id && item.phase === service.phase);
  const project = service.project ? await getPublishedProject(service.project.slug) : null;
  const reference = project?.sections.flatMap(section => section.items ?? []).find(item => item.type === 'video' && item.poster);
  const inquiryHref = `/contact?service=${service.id}`;

  return <>
    <SiteHeader />
    <main id="main-content" className={`page-frame ${styles.page}`} data-page="service" key={service.id}>
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <Link className={styles.back} href="/#services">Nos services</Link>
          <ServiceEntrance>
            <h1>{service.title}</h1>
            <p className={styles.benefit}>{service.benefit}</p>
            <p className={styles.description}>{service.description}</p>
          </ServiceEntrance>
          <div className={styles.heroActions}>
            <Link className="home-button" href={inquiryHref}>{service.cta}</Link>
            <a className="home-text-link" href="#service-scope">Explorer le service</a>
          </div>
        </header>
        <ServiceWorkspace service={service} detail={detail} panels={serviceWorkspace[slug]} />
        {reference && <section className={styles.reference} aria-labelledby="service-reference-title">
          <h2 id="service-reference-title">Une idée du travail, en situation.</h2>
          <ServiceEntrance className={styles.referenceLayout}>
            <div className={styles.referenceCopy}>
              <h3>{project.name}</h3>
              <p>{service.project.context}</p>
              <Link className="home-text-link" href={`/work/${project.slug}`}>Explorer le projet {project.name}</Link>
            </div>
            <MediaDialog item={reference} triggerClass={styles.referenceMedia} label={`Voir le film : ${reference.label ?? project.name}`}>
              <img src={reference.poster} alt={`Un extrait du travail réalisé pour ${project.name}`} width="1080" height="1920" loading="lazy" decoding="async" />
              <span className={styles.play} aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="m8 5 11 7-11 7Z" /></svg>Voir le film</span>
            </MediaDialog>
          </ServiceEntrance>
        </section>}
      </div>
      <PageCta id="service-contact-title" variant={service.phase === 'produire' ? 'showcase' : service.phase === 'preparer' ? 'outline' : 'conversation'}
        title={detail.inquiry.title} body={detail.inquiry.body} href={inquiryHref} action={service.cta}
        secondary={{ href: '/faq', label: 'Les questions fréquentes' }} image={service.image} />
      <nav className={`${styles.wrap} ${styles.related}`} aria-labelledby="service-related-title">
        <div><h2 id="service-related-title">Pour poursuivre.</h2><p>{phase.description}</p></div>
        <div className={styles.relatedLinks}>{related.map(item => <Link key={item.id} href={getServiceHref(item)}>
          {item.title}<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6" /></svg>
        </Link>)}<Link className={styles.faq} href="/faq">Vos questions, nos réponses</Link></div>
      </nav>
      <SiteFooter variant="project" />
    </main>
  </>;
}
