import Link from 'next/link';
import { Play, Plus } from 'lucide-react';
import { notFound, permanentRedirect } from 'next/navigation';
import SiteHeader from '../../../components/layout/site-header.jsx';
import SiteFooter from '../../../components/layout/site-footer.jsx';
import MediaDialog from '../../../components/portfolio/media-dialog.jsx';
import ServiceExplainer from '../../../components/services/service-explainer.jsx';
import { getService, getServiceHref, services } from '../../../content/services.js';
import { serviceDetails } from '../../../content/service-details.js';
import { getPublishedProject } from '../../../lib/cms.js';
import styles from './service.module.css';
import { absoluteSiteUrl } from '../../../lib/site-url.js';

export const dynamicParams = false;
export const dynamic = 'force-dynamic';
export function generateStaticParams() {
  return [...services.map(service => ({ slug: service.id })), { slug: 'analyse' }, { slug: 'amelioration' }];
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  return service ? { title: `${service.title} | Services Clevr Agency`, description: serviceDetails[service.id].intro, alternates: { canonical: absoluteSiteUrl(getServiceHref(service)) } } : {};
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  if (['analyse', 'amelioration'].includes(slug)) permanentRedirect('/services/suivi-optimisation');
  const service = getService(slug);
  if (!service) notFound();
  const detail = serviceDetails[service.id];
  const project = await getPublishedProject(detail.proof.slug);
  const reference = project?.sections.flatMap(section => [...(section.items ?? []), ...(section.more?.items ?? [])]).find(item => item.type === 'video' && item.src === detail.proof.mediaSrc && item.poster);
  const inquiryHref = `/contact?service=${service.id}`;
  const related = services.filter(item => item.id !== service.id && item.phase === service.phase);
  const heroImage = <img src={reference?.poster ?? detail.proof.image} alt={detail.proof.alt} width="1080" height="1350" fetchPriority="high" decoding="async" />;

  return <>
    <SiteHeader />
    <main id="main-content" className={`page-frame ${styles.page}`} data-page="service">
      <div className={styles.wrap}>
        <header className={styles.hero}>
          <div className={styles.heroCopy}>
            <Link className={styles.back} href="/#services">Nos services</Link>
            <h1>{service.title}</h1>
            <p className={styles.benefit}>{service.benefit}</p>
            <p className={styles.intro}>{detail.intro}</p>
            <div className={styles.actions}>
              <Link className="home-button" href={inquiryHref}>{service.cta}</Link>
              <a className={styles.textLink} href="#service-scope">Ce que nous réalisons</a>
            </div>
          </div>
          <figure className={styles.heroFigure}>
            {service.id === 'scripts-scenarios' ? <div className={styles.scriptHero}>
              <p>Une marketplace.<br />Deux points de vue.</p>
              <div><span>Étudiants</span><span>Agences</span></div>
              <p className={styles.scriptResult}>Une écriture adaptée<br />à chaque public.</p>
              <img src={detail.proof.image} alt={detail.proof.alt} width="300" height="160" decoding="async" />
            </div> : reference ? <MediaDialog item={reference} triggerClass={styles.heroMedia} label={`Voir la vidéo ${detail.proof.name} : ${reference.label ?? reference.caption}`}>
              {heroImage}<span className={styles.play}><Play aria-hidden="true" size={16} strokeWidth={1.8} />Voir la vidéo</span>
            </MediaDialog> : <div className={styles.heroMedia}>{heroImage}</div>}
            <figcaption>{detail.proof.name}<span>{service.id === 'suivi-optimisation' ? 'Adaptation éditoriale de prises de parole' : service.id === 'scripts-scenarios' ? 'Dossier de quatre scripts · production en cours' : 'Un projet Clevr à découvrir'}</span></figcaption>
          </figure>
        </header>

        <section className={styles.scope} id="service-scope" aria-labelledby="service-scope-title">
          <div className={styles.sectionIntro}><h2 id="service-scope-title">Ce que nous réalisons avec vous.</h2><p>{detail.fit}</p></div>
          <ul className={styles.deliverables}>{detail.scope.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.body}</p></li>)}</ul>
        </section>
      </div>

      <ServiceExplainer serviceId={service.id} detail={detail} />

      <div className={styles.wrap}>
        {project && <section className={styles.proof} aria-labelledby="service-proof-title">
          <div><p className={styles.projectName}>{project.name}</p><h2 id="service-proof-title">{detail.proof.title}</h2><Link className={styles.textLink} href={`/work/${project.slug}`}>Découvrir le projet {project.name}</Link></div>
          <div><p>{detail.proof.body}</p><p className={styles.contribution}>{detail.proof.contribution}</p></div>
        </section>}
        <section className={styles.practical} aria-labelledby="service-practical-title">
          <div><h2 id="service-practical-title">Pour démarrer.</h2><p>{detail.preparation}</p><p className={styles.small}>Le premier échange permet de préciser les livrables, les validations, le budget et le calendrier.</p></div>
          <div className={styles.faq}>{detail.faqs.map(item => <details key={item.question}><summary>{item.question}<Plus aria-hidden="true" size={20} strokeWidth={1.8} /></summary><p>{item.answer}</p></details>)}</div>
        </section>
        <section className={styles.contact} aria-labelledby="service-contact-title"><div><h2 id="service-contact-title">{detail.inquiry.title}</h2><p>{detail.inquiry.body}</p></div><Link className="home-button" href={inquiryHref}>{service.cta}</Link></section>
        <nav className={styles.related} aria-label="Services complémentaires"><p>Pour poursuivre</p><div>{related.map(item => <Link key={item.id} href={getServiceHref(item)}>{item.title}</Link>)}<Link href="/#services">Tous nos services</Link></div></nav>
      </div>
      <SiteFooter />
    </main>
  </>;
}
