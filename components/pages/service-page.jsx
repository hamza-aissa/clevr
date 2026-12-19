import Link, { Arrow } from '../i18n.jsx';
import { getHref, getLocale, getT, tr, trMedia } from '../../lib/i18n.js';
import { Plus } from 'lucide-react';
import { notFound, permanentRedirect } from 'next/navigation';
import SiteHeader from '../layout/site-header.jsx';
import SiteFooter from '../layout/site-footer.jsx';
import MediaTile from '../portfolio/media-tile.jsx';
import Rail from '../ui/rail.jsx';
import ServiceFan from '../services/service-fan.jsx';
import { getService, getServiceHref, services } from '../../content/services.js';
import { serviceDetails } from '../../content/service-details.js';
import { featuredCases } from '../../content/featured-cases.js';
import { getPublishedProjects, getListedProjects } from '../../lib/cms.js';
import { getProjectMedia } from '../../lib/portfolio.js';
import styles from '../services/service-page.module.css';
import { getPageMetadata, getServiceShareImage, serviceTitles } from '../../lib/page-seo.js';
import { getServiceGraph } from '../../lib/structured-data.js';
import StructuredData from '../ui/structured-data.jsx';

export function generateStaticParams() {
  return [...services.map(service => ({ slug: service.id })), { slug: 'analyse' }, { slug: 'amelioration' }];
}
export const createMetadata = locale => async ({ params }) => {
  const { slug } = await params;
  const service = getService(slug);
  return service ? getPageMetadata({ locale, path: getServiceHref(service), title: serviceTitles[service.id], description: `${tr(serviceDetails[service.id].intro, locale)} ${getT(locale)('Devis gratuit, réponse en moins de 24 h.')}`, image: getServiceShareImage(service.id), imageAlt: `${tr(service.title, locale)}, ${getT(locale)('un service de Clevr Agency')}` }) : {};
};

export default async function ServicePage({ params }) {
  const { slug } = await params;
  if (['analyse', 'amelioration'].includes(slug)) permanentRedirect(getHref('/services/suivi-optimisation'));
  const original = getService(slug);
  if (!original) notFound();
  const t = getT();
  const service = tr(original);
  const detail = tr(serviceDetails[service.id]);
  const list = tr(services);
  const projects = getListedProjects(await getPublishedProjects());
  // Only work whose project is still published in the CMS is shown.
  const media = trMedia(projects.flatMap(getProjectMedia));
  const work = detail.work.map(src => media.find(item => item.src === src)).filter(Boolean);
  const hero = work.slice(0, 3);
  const gallery = work.slice(3);
  const studyProject = projects.find(project => project.slug === detail.caseStudy);
  const study = studyProject && tr(featuredCases[studyProject.slug]);
  const inquiryHref = `/contact?service=${service.id}`;
  const position = services.indexOf(original);
  const next = list[(position + 1) % services.length];

  return <>
    <StructuredData data={getServiceGraph(service, detail.intro, getServiceHref(service), getLocale())} />
    <SiteHeader />
    <main id="main-content" className={`page-frame ${styles.page}`} data-page="service">
      <header className={styles.hero} data-tone={detail.tone} style={{ background: detail.background }}>
        <div className={`${styles.wrap} ${styles.heroGrid}`}>
          <div>
            <p className={styles.step}><Link href="/#services">{t('Nos services')}</Link><i aria-hidden="true" /><span>{String(position + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span></p>
            <h1>{service.title}</h1>
            <p className={styles.benefit}>{service.benefit}</p>
            <p className={styles.intro}>{detail.intro}</p>
            <div className={styles.actions}>
              <Link className="home-button" href={inquiryHref}>{service.cta}</Link>
              <a className={styles.textLink} href="#service-scope">{t('Ce que vous recevez')}</a>
            </div>
          </div>
          {hero.length > 0 && <ServiceFan items={hero} />}
        </div>
      </header>

      <section className={`${styles.wrap} ${styles.section}`} id="service-scope" aria-labelledby="service-scope-title">
        <div className={styles.heading}><h2 id="service-scope-title">{t('Ce que vous recevez.')}</h2><p>{detail.fit}</p></div>
        <Rail className={styles.scope}>{detail.scope.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.body}</p></li>)}</Rail>
      </section>

      {gallery.length > 0 && <section className={styles.gallery} aria-labelledby="service-work-title">
        <div className={styles.wrap}>
          <div className={styles.heading}><h2 id="service-work-title">{detail.workTitle ?? t('Déjà fait pour nos clients.')}</h2>
            <Link className={styles.textLink} href="/work">{t('Toutes nos réalisations')}</Link></div>
          <Rail data-rail-media>{gallery.map(item => <li key={item.src}><MediaTile item={item} sizes="(max-width: 800px) 74vw, 25vw" /></li>)}</Rail>
        </div>
      </section>}

      <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="service-method-title">
        <div className={styles.heading}><h2 id="service-method-title">{t('Comment ça se passe.')}</h2><p><strong>{t('Pour commencer.')}</strong> {detail.preparation}</p></div>
        <Rail as="ol" className={styles.method}>
          <li><span aria-hidden="true">1</span><h3>{t('Vous nous écrivez')}</h3><p>{t('Réponse en moins de 24 h. Devis gratuit après un premier échange.')}</p></li>
          {detail.process.map((item, index) => <li key={item.title}><span aria-hidden="true">{index + 2}</span><h3>{item.title}</h3><p>{item.body}</p></li>)}
        </Rail>
      </section>

      {study && <section className={styles.wrap} aria-label={t('Un projet lié à ce service')}><Link className={styles.study} href={`/work/${studyProject.slug}`}>
        <span>{study.label ?? t('Étude de cas')} · {studyProject.name}</span><strong>{study.title}</strong><em>{study.label ? t('Voir le projet') : t('Lire l’étude de cas')} <Arrow /></em>
      </Link></section>}

      <section className={`${styles.wrap} ${styles.section} ${styles.questions}`} aria-labelledby="service-faq-title">
        <h2 id="service-faq-title">{t('Vos questions.')}</h2>
        <div>{detail.faqs.map(item => <details key={item.question}><summary>{item.question}<Plus aria-hidden="true" size={22} strokeWidth={1.8} /></summary><p>{item.answer}</p></details>)}</div>
      </section>

      <section className={styles.cta} aria-labelledby="service-contact-title"><div className={styles.wrap}>
        <h2 id="service-contact-title">{detail.inquiry.title}</h2><p>{detail.inquiry.body}</p>
        <Link className="home-button" href={inquiryHref}>{service.cta}</Link>
      </div></section>

      <nav className={`${styles.wrap} ${styles.related}`} aria-label={t('Nos services')}>
        <div>{list.map(item => <Link key={item.id} href={getServiceHref(item)} aria-current={item.id === service.id ? 'page' : undefined}>{item.title}</Link>)}</div>
        <Link className={styles.next} href={getServiceHref(next)}><small>{t('Service suivant')}</small>{next.title} <Arrow /></Link>
      </nav>
      <SiteFooter />
    </main>
  </>;
}
