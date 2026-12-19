'use client';

import Link, { Arrow, useT } from '../i18n.jsx';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import MediaTile from './media-tile.jsx';
import FilterBar from '../ui/filter-bar.jsx';
import Rail from '../ui/rail.jsx';
import SiteWindow from './site-window.jsx';
import CaseCard from './case-card.jsx';
import PhotoTable from './photo-table.jsx';
import styles from '../../styles/work.module.css';

const ease = [.16, 1, .3, 1];

export default function PortfolioBrowser({ portfolio, cases, studies, initialFilter }) {
  const t = useT();
  const { entries, videos, photos, websites, sectors } = portfolio;
  const content = useRef(null);
  const reduced = useReducedMotion();
  const filters = [
    { id: 'tout', label: t('Tout') },
    ...(videos.length ? [{ id: 'videos', label: t('Vidéos') }] : []),
    ...(photos.length ? [{ id: 'photos', label: t('Shooting photo') }] : []),
    ...(websites.length ? [{ id: 'sites', label: t('Sites & applications') }] : []),
    ...sectors,
  ];
  const known = filters.map(item => item.id).join(' ');
  // Rendered by the server with the requested filter, so a direct link never shows “Tout” first.
  const [filter, setFilter] = useState(known.split(' ').includes(initialFilter) ? initialFilter : 'tout');

  // The choice lives in the address (?filtre=videos), so it can be shared and linked to.
  useEffect(() => {
    const sync = () => {
      const wanted = new URLSearchParams(window.location.search).get('filtre');
      setFilter(known.split(' ').includes(wanted) ? wanted : 'tout');
    };
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, [known]);

  function select(next, scroll = false) {
    setFilter(next);
    const url = new URL(window.location.href);
    if (next === 'tout') url.searchParams.delete('filtre');
    else url.searchParams.set('filtre', next);
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}`);
    if (scroll) content.current?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  }

  const sector = sectors.find(item => item.id === filter);
  // Clients with the most visuals first, so the page opens on finished work.
  const clients = entries.filter(entry => entry.sectors.includes(filter)).sort((a, b) => b.media.length - a.media.length);

  return <>
    <section className={styles.hero} aria-labelledby="work-title">
      <div className={styles.wrap}>
        <h1 id="work-title">{t('Nos réalisations.')}</h1>
        <p>{t('Choisissez ce que vous cherchez : un format ou votre secteur.')}</p>
        <FilterBar className={styles.filters} items={filters} selected={filter} onSelect={select} label={t('Filtrer les réalisations')} />
      </div>
    </section>

    <div className={`${styles.wrap} ${styles.results}`} ref={content}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={filter} initial={{ opacity: 0, y: reduced ? 0 : 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -8, transition: { duration: reduced ? 0 : .14 } }}
          transition={{ duration: reduced ? 0 : .42, ease }}>
          {filter === 'tout' && <>
            {cases.length > 0 && <Group title={t('Nos études de cas.')} lead={t('Le point de départ, ce qu’on a fait, ce que ça donne.')}>
              <Rail className={styles.cases}>{cases.map((item, index) => <li key={item.slug}><CaseCard slug={item.slug} name={item.name} kind={item.kind} text={item.card} proof={item.proof} tone={index % 2 ? 'clair' : 'vert'} order={index} /></li>)}</Rail>
            </Group>}
            {videos.length > 0 && <Group title={t('Vidéos.')} lead={t('Cliquez : la vidéo se lance sur place, avec le son.')}
              more={videos.length > 8 ? { label: `${t('Voir toutes les vidéos')} (${videos.length})`, onClick: () => select('videos', true) } : null}>
              <MediaGrid rail start={3} items={videos.filter(item => !isWide(item)).slice(0, 8)} />
            </Group>}
            {photos.length > 0 && <Group title={t('Shooting photo.')} lead={t('Mode, cuisine et événements.')}
              more={photos.length > 6 ? { label: `${t('Voir toutes les photos')} (${photos.length})`, onClick: () => select('photos', true) } : null}>
              <PhotoTable photos={photos} />
            </Group>}
            {websites.length > 0 && <Group title={t('Sites & applications.')} lead={t('Conçus et développés par notre équipe.')}><Websites items={websites} /></Group>}
          </>}
          {filter === 'videos' && <>
            <Group title={t('Toutes nos vidéos.')} lead={t('Cliquez : la vidéo se lance sur place, avec le son.')}><MediaGrid items={videos.filter(item => !isWide(item))} /></Group>
            {videos.some(isWide) && <Group title={t('Interviews & teasers.')} lead={t('Au format paysage.')}><MediaGrid items={videos.filter(isWide)} format="landscape" /></Group>}
          </>}
          {filter === 'photos' && <Group title={t('Nos shootings photo.')} lead={t('Mode, cuisine et événements.')}><PhotoWall items={photos} /></Group>}
          {filter === 'sites' && <Group title={t('Sites & applications.')} lead={t('Conçus et développés par notre équipe.')}><Websites items={websites} /></Group>}
          {sector && <Group title={sector.title} lead={t('Le travail, client par client.')}>
            <div className={styles.clients}>{clients.map(entry => <Client key={entry.slug} entry={entry} limit={clients.length > 1 ? 4 : Infinity}
              featured={studies.includes(entry.slug)} />)}</div>
          </Group>}
        </motion.div>
      </AnimatePresence>
    </div>
  </>;
}

function Group({ title, lead, more, children }) {
  return <section className={styles.group}>
    <div className={styles.groupHeading}><h2>{title}</h2><p>{lead}</p></div>
    {children}
    {more && <button type="button" className={styles.more} onClick={more.onClick}>{more.label}</button>}
  </section>;
}

const isWide = item => item.width > item.height;
const formats = { landscape: styles.mediaGridLandscape };

// `rail`: a carousel on phones. The complete lists (filters) stay in two columns there.
function MediaGrid({ items, format, showName = true, rail = false, start }) {
  const List = rail ? Rail : 'ul';
  return <List className={`${styles.mediaGrid} ${formats[format] ?? ''}`} {...(rail && { 'data-rail-media': '', start })}>{items.map(item => <li key={item.src} style={rail && format === 'landscape' ? { '--ratio': 1.5 } : undefined}>
    <MediaTile item={item} showName={showName} {...(rail && { sizes: '(max-width: 800px) 74vw, 25vw' })} /></li>)}</List>;
}

// Vertical and horizontal pieces side by side, all the same height, none cropped.
function MediaRow({ items }) {
  return <Rail className={styles.mediaRow} data-rail-media>{[...items].sort((a, b) => isWide(a) - isWide(b)).map(item => {
    const ratio = item.width && item.height ? item.width / item.height : 9 / 16;
    return <li key={item.src} data-wide={ratio > 1 || undefined} style={{ flexGrow: ratio, '--ratio': ratio }}><MediaTile item={item} natural showName={false} sizes={ratio > 1 ? '(max-width: 700px) 90vw, 60vw' : '(max-width: 800px) 74vw, 25vw'} /></li>;
  })}</Rail>;
}

function PhotoWall({ items }) {
  return <ul className={styles.photoWall}>{items.map(item => <li key={item.src}><MediaTile item={item} natural sizes="(max-width: 700px) 46vw, 33vw" /></li>)}</ul>;
}

function Websites({ items }) {
  const t = useT();
  return <div className={styles.clients}>{items.map(entry => {
    const screens = entry.media.filter(item => item.type === 'image');
    return <article className={styles.website} key={entry.slug}>
      <div className={styles.websiteHeading}>
        <div><h3>{entry.name}</h3><p>{entry.site?.description ?? entry.status}</p></div>
        <Link className={styles.clientLink} href={`/work/${entry.slug}`}>{t('Voir le projet')} <Arrow /></Link>
      </div>
      {entry.site && <SiteWindow site={entry.site} name={entry.name} />}
      {screens.length > 0 && <>
        <p className={styles.screensTitle}>{t('Son application de gestion, Nexus.')} <span>{t('Données de démonstration.')}</span></p>
        <Rail className={styles.screens} start={1} data-rail-media>{screens.slice(0, 5).map(item => <li key={item.src}><MediaTile item={item} showName={false} showLink={false} sizes="(max-width: 800px) 56vw, 220px" /></li>)}</Rail>
      </>}
    </article>;
  })}</div>;
}

function Client({ entry, featured, limit }) {
  const t = useT();
  const rest = entry.media.length - limit;
  const shown = entry.media.slice(0, limit);
  const mixed = shown.length > 1 && shown.some(isWide) && !shown.every(isWide);
  return <article className={styles.client} data-compact={entry.media.length < 2 || undefined}>
    <div className={styles.clientHeading}>
      <div><h3>{entry.name}</h3><p>{entry.description}</p></div>
      <Link className={styles.clientLink} href={`/work/${entry.slug}`}>{featured ? t('Lire l’étude de cas') : rest > 0 ? `${t('Tout voir')} (${entry.media.length})` : t('Voir le projet')} <Arrow /></Link>
    </div>
    {mixed ? <MediaRow items={entry.media.slice(0, limit)} /> : entry.media.length > 0
      ? <MediaGrid rail items={entry.media.slice(0, limit)} format={entry.media.filter(isWide).length > entry.media.length / 2 ? 'landscape' : undefined} showName={false} />
      : <Link className={styles.pending} href={`/work/${entry.slug}`} aria-label={`${entry.name} : ${entry.status}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {entry.cover && <img src={entry.cover} alt="" width="720" height="405" loading="lazy" decoding="async" />}
          <span>{entry.status}</span>
        </Link>}
  </article>;
}
