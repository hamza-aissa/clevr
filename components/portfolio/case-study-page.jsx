import Link from 'next/link';
import MediaTile from './media-tile.jsx';
import SiteWindow from './site-window.jsx';
import { websites } from '../../content/websites.js';
import ResponsiveImage from '../ui/responsive-image.jsx';
import { featuredCases } from '../../content/featured-cases.js';
import { getService, getServiceHref } from '../../content/services.js';
import { getProjectMedia } from '../../lib/portfolio.js';
import styles from '../../styles/case-study.module.css';

export default function CaseStudyPage({ project, projects }) {
  const study = featuredCases[project.slug];
  const media = getProjectMedia(project);
  const hero = media.find(item => item.src === study.heroVideo) ?? media.find(item => item.type === 'video') ?? media[0];
  const videos = media.filter(item => item.type === 'video');
  const images = media.filter(item => item.type === 'image');
  const others = Object.keys(featuredCases).filter(slug => slug !== project.slug)
    .flatMap(slug => projects.find(item => item.slug === slug) ?? []);
  const site = websites[project.slug];
  const inquiryHref = `/contact?project=${encodeURIComponent(project.slug)}`;
  const lead = study.title.replace(study.highlight, '');

  return <>
    <header className={styles.hero}>
      <div className={`${styles.wrap} ${styles.heroGrid}`}>
        <div>
          <nav className={styles.crumbs} aria-label="Fil d’Ariane"><Link href="/work">Nos réalisations</Link><span aria-hidden="true">/</span><span aria-current="page">{project.name}</span></nav>
          <p className={styles.kind}>Étude de cas · {study.kind}</p>
          <h1>{lead}<span>{study.highlight}</span></h1>
          <p className={styles.intro}>{study.intro}</p>
          <div className={styles.actions}>
            <Link className="home-button" href={inquiryHref}>Demander un devis gratuit</Link>
            {site ? <a className={styles.textLink} href={site.url} target="_blank" rel="noreferrer">Visiter le site<span className="sr-only"> (nouvel onglet)</span></a>
              : <a className={styles.textLink} href="#realisations">Voir le travail</a>}
          </div>
        </div>
        {hero && <div className={styles.heroMedia}><MediaTile item={hero} showName={false} showLink={false} priority sizes="(max-width: 900px) 70vw, 380px" /></div>}
      </div>
      <dl className={`${styles.wrap} ${styles.facts}`}>{study.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
    </header>

    {study.results.length > 0 && <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="case-results">
      <div className={styles.heading}><p>Les résultats</p><h2 id="case-results">Ce que ça a donné.</h2></div>
      <dl className={styles.results}>{study.results.map(result => <div key={result.label}><dt>{result.label}</dt><dd>{result.value}</dd></div>)}</dl>
      {study.resultsSource && <p className={styles.source}>{study.resultsSource}</p>}
    </section>}

    <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="case-start">
      <div className={styles.heading}><p>Le point de départ</p><h2 id="case-start">{study.startTitle}</h2></div>
      <ul className={styles.start}>{study.start.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.body}</p></li>)}</ul>
    </section>

    <section className={styles.work} aria-labelledby="case-work">
      <div className={styles.wrap}>
        <div className={styles.heading}><p>Ce qu’on a fait</p><h2 id="case-work">{study.workTitle}</h2></div>
        <ol className={styles.steps}>{study.work.map((item, index) => <li key={item.title}>
          <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.body}</p>
        </li>)}</ol>
      </div>
    </section>

    <section className={`${styles.wrap} ${styles.section}`} id="realisations" aria-labelledby="case-media">
      <div className={styles.heading}><p>Les réalisations</p><h2 id="case-media">{study.mediaTitle}</h2></div>
      {site && <div className={styles.site}><SiteWindow site={site} name={project.name} /><p>{site.description}</p></div>}
      {images.length > 0 && videos.length === 1
        ? <ul className={`${styles.media} ${styles.mixed}`}>{[...videos, ...images].map(item => <li key={item.src}><MediaTile item={item} showName={false} showLink={false} /></li>)}</ul>
        : <ul className={styles.media}>{media.map(item => <li key={item.src}><MediaTile item={item} showName={false} showLink={false} sizes="(max-width: 700px) 46vw, 33vw" /></li>)}</ul>}
    </section>

    <section className={`${styles.wrap} ${styles.section} ${styles.services}`} aria-labelledby="case-services">
      <div className={styles.heading}><p>Les services</p><h2 id="case-services">Utilisés pour {project.name}.</h2></div>
      <ul>{study.services.map(getService).filter(Boolean).map(service => <li key={service.id}><Link href={getServiceHref(service)}>
        <h3>{service.title}<span aria-hidden="true">→</span></h3><p>{service.benefit}</p>
      </Link></li>)}</ul>
    </section>

    <section className={styles.cta} aria-labelledby="case-cta">
      <div className={styles.wrap}>
        <h2 id="case-cta">{study.ctaTitle}</h2>
        <p>Devis gratuit, réponse en moins de 24 h.</p>
        <Link className="home-button" href={inquiryHref}>Demander un devis gratuit</Link>
      </div>
    </section>

    {others.length > 0 && <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="case-others">
      <div className={styles.othersHeading}><h2 id="case-others">Les autres études de cas.</h2><Link className={styles.textLink} href="/work">Toutes nos réalisations</Link></div>
      <ul className={styles.others}>{others.map(other => <li key={other.slug}><Link href={`/work/${other.slug}`}>
        <ResponsiveImage src={featuredCases[other.slug].image} alt="" width={720} height={720} sizes="(max-width: 700px) 92vw, 45vw" loading="lazy" decoding="async" />
        <span><strong>{other.name}</strong>{featuredCases[other.slug].title}</span>
      </Link></li>)}</ul>
    </section>}
  </>;
}
