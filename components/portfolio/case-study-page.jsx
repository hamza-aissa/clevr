import Link, { Arrow } from '../i18n.jsx';
import { getT, tr, trMedia } from '../../lib/i18n.js';
import JustifiedGallery from './justified-gallery.jsx';
import MediaTile from './media-tile.jsx';
import SiteWindow from './site-window.jsx';
import { websites } from '../../content/websites.js';
import Rail from '../ui/rail.jsx';
import MetricCountUp from './metric-count-up.jsx';
import CaseCard from './case-card.jsx';
import { featuredCases, getStudy, pinnedCases } from '../../content/featured-cases.js';
import { getService, getServiceHref } from '../../content/services.js';
import { getProjectMedia } from '../../lib/portfolio.js';
import styles from '../../styles/case-study.module.css';

export default function CaseStudyPage({ project, projects }) {
  const t = getT();
  const study = tr(getStudy(project));
  const media = trMedia(getProjectMedia(project)).filter(item => !study.withoutVideos || item.type !== 'video');
  const hero = study.heroPhoto ? { type: 'image', project: project.name, ...study.heroPhoto } : media.find(item => item.src === (study.heroVideo ?? study.heroImage)) ?? media.find(item => item.type === 'video') ?? media[0];
  const videos = media.filter(item => item.type === 'video');
  const wide = item => item.width > item.height;
  const images = media.filter(item => item.type === 'image');
  // One group for the vertical videos, one for the photos, one for the wide videos;
  // a lone reel or film joins the photos instead of standing by itself.
  const reels = videos.filter(item => !wide(item));
  const films = videos.filter(wide);
  const alone = list => images.length > 0 && list.length === 1;
  // Few videos and no photo: everything fits on one row.
  const groups = !images.length && videos.length < 4 ? [{ title: t('Les vidéos.'), items: [...reels, ...films] }] : [
    { title: t('Les vidéos.'), items: alone(reels) ? [] : reels },
    { title: t('Les photos.'), items: [...(alone(reels) ? reels : []), ...images, ...(alone(films) ? films : [])] },
    { title: reels.length ? t('Au format paysage.') : t('Les interviews.'), items: alone(films) ? [] : films },
  ].filter(group => group.items.length);
  const others = [...new Set([...pinnedCases, ...Object.keys(featuredCases)])].filter(slug => slug !== project.slug).slice(0, 2)
    .flatMap(slug => projects.find(item => item.slug === slug) ?? []);
  const scriptVideo = study.script && media.find(item => item.src === study.script.src);
  const site = tr(websites[project.slug]);
  const logo = project.brand?.logo?.src?.replace(/(-clair)?\.svg$/, '-clair.svg');
  const inquiryHref = `/contact?project=${encodeURIComponent(project.slug)}`;
  // A single piece already opens the page: it is not repeated below.
  const gallery = site || media.length > 1;
  const lead = study.title.replace(study.highlight, '');

  return <>
    <header className={styles.hero}>
      <div className={`${styles.wrap} ${styles.heroGrid}`}>
        <div>
          <nav className={styles.crumbs} aria-label={t('Fil d’Ariane')}><Link href="/work">{t('Nos réalisations')}</Link><span aria-hidden="true">/</span><span aria-current="page">{project.name}</span></nav>
          <p className={styles.kind}>{study.label ?? t('Étude de cas')} · {study.kind}</p>
          <h1>{lead}<span>{study.highlight}</span></h1>
          <p className={styles.intro}>{study.intro}</p>
          <div className={styles.actions}>
            <Link className="home-button" href={inquiryHref}>{t('Demander un devis gratuit')}</Link>
            {gallery ? site ? <a className={styles.textLink} href={site.url} target="_blank" rel="noreferrer">{t('Visiter le site')}<span className="sr-only"> {t('(nouvel onglet)')}</span></a>
              : <a className={styles.textLink} href="#realisations">{t('Voir le travail')}</a> : null}
          </div>
        </div>
        {hero ? <div className={styles.heroMedia} data-wide={wide(hero) || undefined}><MediaTile item={hero} natural={hero.type === 'image'} showName={false} showLink={false} priority sizes="(max-width: 900px) 70vw, 380px" /></div>
          : logo && <div className={styles.heroLogo}><img src={logo} alt={t('Logo de {name}', { name: project.name })} width="400" height="240" /></div>}
      </div>
      <dl className={`${styles.wrap} ${styles.facts}`}>{study.facts.map(fact => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
    </header>

    {study.results.length > 0 && <section className={styles.outcome} aria-labelledby="case-results"><div className={styles.wrap}>
      <div className={styles.heading}><p>{study.resultsEyebrow ?? t('Les résultats')}</p><h2 id="case-results">{study.resultsTitle ?? t('Ce que ça a donné.')}</h2>
        {study.resultsText && <p className={styles.outcomeText}>{study.resultsText}</p>}</div>
      <dl className={styles.results} style={{ '--columns': Math.min(3, study.results.length) }}>{study.results.map((result, index) => <div key={result.label}><dt>{result.label}</dt><dd><MetricCountUp value={result.value} delay={index * .1} /></dd></div>)}</dl>
      {study.views && <ViewBars {...study.views} unit={t('vues')} />}
      {study.resultsSource && <p className={styles.source}>{study.resultsSource}</p>}
    </div></section>}

    {(study.start.length > 0 || study.startText?.length > 0) && <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="case-start">
      <div className={styles.heading}><p>{t('Le point de départ')}</p><h2 id="case-start">{study.startTitle}</h2></div>
      {study.startText?.map(text => <p className={styles.startText} key={text}>{text}</p>)}
      {study.start.length > 0 && <Rail className={styles.start}>{study.start.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.body}</p></li>)}</Rail>}
    </section>}

    {study.work.length > 0 && <section className={styles.work} aria-labelledby="case-work">
      <div className={styles.wrap}>
        <div className={styles.heading}><p>{t('Ce qu’on a fait')}</p><h2 id="case-work">{study.workTitle}</h2></div>
        <Rail as="ol" className={styles.steps}>{study.work.map((item, index) => <li key={item.title}>
          <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><h3>{item.title}</h3><p>{item.body}</p>
        </li>)}</Rail>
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
      <div className={styles.heading}><p>{t('Les réalisations')}</p><h2 id="case-media">{study.mediaTitle}</h2></div>
      {site && <div className={styles.site}><SiteWindow site={site} name={project.name} /><p>{site.description}</p></div>}
      {site
        ? <><Gallery items={videos} /><Gallery items={images} className={styles.mixed} start={1} />{images.length > 0 && <p className={styles.demo}>{t('Captures de Nexus avec des données de démonstration.')}</p>}</>
        : <>
          {groups.map(group => <div className={styles.group} key={group.title}>
            {groups.length > 1 && <h3>{group.title}</h3>}
            <JustifiedGallery items={group.items} />
          </div>)}
        </>}
    </section>}

    {study.services.length > 0 && <section className={`${styles.wrap} ${styles.section} ${gallery ? styles.services : ''}`} aria-labelledby="case-services">
      <div className={styles.heading}><p>{t('Les services')}</p><h2 id="case-services">{t('Utilisés pour {name}.', { name: t(project.name) })}</h2></div>
      <Rail className={styles.serviceList} data-many={study.services.length > 4 || undefined}>{tr(study.services.map(getService).filter(Boolean)).map(service => <li key={service.id}><Link href={getServiceHref(service)}>
        <h3>{service.title}<Arrow /></h3><p>{service.benefit}</p>
      </Link></li>)}</Rail>
    </section>}

    <section className={styles.cta} aria-labelledby="case-cta">
      <div className={styles.wrap}>
        <h2 id="case-cta">{study.ctaTitle}</h2>
        <p>{t('Devis gratuit, réponse en moins de 24 h.')}</p>
        <Link className="home-button" href={inquiryHref}>{t('Demander un devis gratuit')}</Link>
      </div>
    </section>

    {others.length > 0 && <section className={`${styles.wrap} ${styles.section}`} aria-labelledby="case-others">
      <div className={styles.othersHeading}><h2 id="case-others">{t('Les études de cas.')}</h2><Link className={styles.textLink} href="/work">{t('Toutes nos réalisations')}</Link></div>
      <Rail className={styles.others}>{others.map((other, index) => { const item = tr(featuredCases[other.slug]); return <li key={other.slug}>
        <CaseCard slug={other.slug} name={other.name} kind={item.kind} text={item.title} proof={item.proof} tone={index % 2 ? 'clair' : 'vert'} order={index} action={item.label ? 'Voir le projet' : undefined} />
      </li>; })}</Rail>
    </section>}
  </>;
}

function Gallery({ items, className = '', start }) {
  if (!items.length) return null;
  return <div className={styles.gallery}><Rail className={`${styles.media} ${className}`} start={start} data-rail-media>{items.map(item => <li key={item.src} style={item.width && item.height ? { '--ratio': item.width / item.height } : undefined}><MediaTile item={item} showName={false} showLink={false} sizes="(max-width: 800px) 74vw, 33vw" /></li>)}</Rail></div>;
}

// One bar per video, drawn to the same scale from zero, with its figure beside it.
function ViewBars({ title, items, note, unit }) {
  const highest = Math.max(...items.map(item => item.value));
  return <figure className={styles.views}>
    <figcaption>{title}</figcaption>
    <ol>{items.map(item => <li key={item.label} style={{ '--share': item.value / highest }}><i aria-hidden="true" /><span><bdi dir="ltr">{item.label}</bdi><span className="sr-only"> {unit}</span></span></li>)}</ol>
    {note && <p>{note}</p>}
  </figure>;
}
