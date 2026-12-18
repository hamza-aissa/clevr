import Link from 'next/link';
import JustifiedGallery from './justified-gallery.jsx';
import MediaTile from './media-tile.jsx';
import SiteWindow from './site-window.jsx';
import { websites } from '../../content/websites.js';
import CaseCard from './case-card.jsx';
import { featuredCases, getStudy, pinnedCases } from '../../content/featured-cases.js';
import { getService, getServiceHref } from '../../content/services.js';
import { getProjectMedia } from '../../lib/portfolio.js';
import styles from '../../styles/case-study.module.css';

export default function CaseStudyPage({ project, projects }) {
  const study = getStudy(project);
  const media = getProjectMedia(project);
  const hero = media.find(item => item.src === (study.heroVideo ?? study.heroImage)) ?? media.find(item => item.type === 'video') ?? media[0];
  const videos = media.filter(item => item.type === 'video');
  const wide = item => item.width > item.height;
  const images = media.filter(item => item.type === 'image');
  // One group for the vertical videos, one for the photos, one for the wide videos;
  // a lone reel or film joins the photos instead of standing by itself.
  const reels = videos.filter(item => !wide(item));
  const films = videos.filter(wide);
  const alone = list => images.length > 0 && list.length === 1;
  // Few videos and no photo: everything fits on one row.
  const groups = !images.length && videos.length < 4 ? [{ title: 'Les vidéos.', items: [...reels, ...films] }] : [
    { title: 'Les vidéos.', items: alone(reels) ? [] : reels },
    { title: 'Les photos.', items: [...(alone(reels) ? reels : []), ...images, ...(alone(films) ? films : [])] },
    { title: reels.length ? 'Au format paysage.' : 'Les interviews.', items: alone(films) ? [] : films },
  ].filter(group => group.items.length);
  const others = [...new Set([...pinnedCases, ...Object.keys(featuredCases)])].filter(slug => slug !== project.slug).slice(0, 2)
    .flatMap(slug => projects.find(item => item.slug === slug) ?? []);
  const scriptVideo = study.script && media.find(item => item.src === study.script.src);
  const site = websites[project.slug];
  const logo = project.brand?.logo?.src?.replace(/(-clair)?\.svg$/, '-clair.svg');
  const inquiryHref = `/contact?project=${encodeURIComponent(project.slug)}`;
  // A single piece already opens the page: it is not repeated below.
  const gallery = site || media.length > 1;
  const lead = study.title.replace(study.highlight, '');

  return <>
    <header className={styles.hero}>
      <div className={`${styles.wrap} ${styles.heroGrid}`}>
        <div>
          <nav className={styles.crumbs} aria-label="Fil d’Ariane"><Link href="/work">Nos réalisations</Link><span aria-hidden="true">/</span><span aria-current="page">{project.name}</span></nav>
          <p className={styles.kind}>{study.label ?? 'Étude de cas'} · {study.kind}</p>
          <h1>{lead}<span>{study.highlight}</span></h1>
          <p className={styles.intro}>{study.intro}</p>
          <div className={styles.actions}>
            <Link className="home-button" href={inquiryHref}>Demander un devis gratuit</Link>
            {gallery ? site ? <a className={styles.textLink} href={site.url} target="_blank" rel="noreferrer">Visiter le site<span className="sr-only"> (nouvel onglet)</span></a>
              : <a className={styles.textLink} href="#realisations">Voir le travail</a> : null}
          </div>
        </div>
        {hero ? <div className={styles.heroMedia} data-wide={wide(hero) || undefined}><MediaTile item={hero} natural={hero.type === 'image'} showName={false} showLink={false} priority sizes="(max-width: 900px) 70vw, 380px" /></div>
          : logo && <div className={styles.heroLogo}><img src={logo} alt={`Logo de ${project.name}`} width="400" height="240" /></div>}
      </div>
      <dl className={`${styles.wrap} ${styles.facts}`}>{study.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
    </header>

    {study.results.length > 0 && <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="case-results">
      <div className={styles.heading}><p>Les résultats</p><h2 id="case-results">Ce que ça a donné.</h2></div>
      <dl className={styles.results}>{study.results.map(result => <div key={result.label}><dt>{result.label}</dt><dd>{result.value}</dd></div>)}</dl>
      {study.resultsSource && <p className={styles.source}>{study.resultsSource}</p>}
    </section>}

    {(study.start.length > 0 || study.startText?.length > 0) && <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="case-start">
      <div className={styles.heading}><p>Le point de départ</p><h2 id="case-start">{study.startTitle}</h2></div>
      {study.startText?.map(text => <p className={styles.startText} key={text}>{text}</p>)}
      {study.start.length > 0 && <ul className={styles.start}>{study.start.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.body}</p></li>)}</ul>}
    </section>}

    {study.work.length > 0 && <section className={styles.work} aria-labelledby="case-work">
      <div className={styles.wrap}>
        <div className={styles.heading}><p>Ce qu’on a fait</p><h2 id="case-work">{study.workTitle}</h2></div>
        <ol className={styles.steps}>{study.work.map((item, index) => <li key={item.title}>
          <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.body}</p>
        </li>)}</ol>
      </div>
    </section>}

    {study.method && <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="case-method">
      <div className={styles.heading}><p>{study.method.eyebrow}</p><h2 id="case-method">{study.method.title}</h2></div>
      <dl className={styles.method}>{study.method.items.map(item => <div key={item.label}><dt>{item.label}</dt><dd>{item.body}</dd></div>)}</dl>
    </section>}

    {study.script && <section className={styles.script} aria-labelledby="case-script"><div className={`${styles.wrap} ${styles.scriptGrid}`}>
      <div>
        <h2 id="case-script">{study.script.title}</h2>
        <ul>{study.script.lines.map(line => <li key={line.text}><span>{line.who}</span><p>{line.text}</p></li>)}</ul>
        <p className={styles.scriptSource}>{study.script.source}</p>
      </div>
      {scriptVideo && <div className={styles.scriptVideo}><MediaTile item={scriptVideo} showName={false} showLink={false} sizes="(max-width: 900px) 70vw, 340px" /></div>}
    </div></section>}

    {gallery && <section className={`${styles.wrap} ${styles.section}`} id="realisations" aria-labelledby="case-media">
      <div className={styles.heading}><p>Les réalisations</p><h2 id="case-media">{study.mediaTitle}</h2></div>
      {site && <div className={styles.site}><SiteWindow site={site} name={project.name} /><p>{site.description}</p></div>}
      {site
        ? <><Gallery items={videos} /><Gallery items={images} className={styles.mixed} />{images.length > 0 && <p className={styles.demo}>Captures de Nexus avec des données de démonstration.</p>}</>
        : <>
          {groups.map(group => <div className={styles.group} key={group.title}>
            {groups.length > 1 && <h3>{group.title}</h3>}
            <JustifiedGallery items={group.items} />
          </div>)}
        </>}
    </section>}

    {study.services.length > 0 && <section className={`${styles.wrap} ${styles.section} ${gallery ? styles.services : ''}`} aria-labelledby="case-services">
      <div className={styles.heading}><p>Les services</p><h2 id="case-services">Utilisés pour {project.name}.</h2></div>
      <ul className={styles.serviceList} data-many={study.services.length > 4 || undefined}>{study.services.map(getService).filter(Boolean).map(service => <li key={service.id}><Link href={getServiceHref(service)}>
        <h3>{service.title}<span aria-hidden="true">→</span></h3><p>{service.benefit}</p>
      </Link></li>)}</ul>
    </section>}

    <section className={styles.cta} aria-labelledby="case-cta">
      <div className={styles.wrap}>
        <h2 id="case-cta">{study.ctaTitle}</h2>
        <p>Devis gratuit, réponse en moins de 24 h.</p>
        <Link className="home-button" href={inquiryHref}>Demander un devis gratuit</Link>
      </div>
    </section>

    {others.length > 0 && <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="case-others">
      <div className={styles.othersHeading}><h2 id="case-others">Les études de cas.</h2><Link className={styles.textLink} href="/work">Toutes nos réalisations</Link></div>
      <ul className={styles.others}>{others.map((other, index) => { const item = featuredCases[other.slug]; return <li key={other.slug}>
        <CaseCard slug={other.slug} name={other.name} kind={item.kind} text={item.title} tone={index % 2 ? 'clair' : 'vert'} order={index} action={item.label ? 'Voir le projet' : undefined} />
      </li>; })}</ul>
    </section>}
  </>;
}

function Gallery({ items, className = '' }) {
  if (!items.length) return null;
  return <ul className={`${styles.media} ${className}`}>{items.map(item => <li key={item.src}><MediaTile item={item} showName={false} showLink={false} sizes="(max-width: 700px) 46vw, 33vw" /></li>)}</ul>;
}
