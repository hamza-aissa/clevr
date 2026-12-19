import { getT } from '../../lib/i18n.js';
import Link, { Arrow } from '../i18n.jsx';
import VideoCarousel from './video-carousel.jsx';

export default function SelectedProjects({ reels }) {
  const t = getT();
  return (
    <section className="home-reels-section" aria-labelledby="selected-title" id="work">
      <div className="home-reels-heading home-wrap">
        <Link className="home-reels-all" href="/work">{t('Toutes nos réalisations')} <Arrow /></Link>
        <h2 id="selected-title">{t('Nos dernières réalisations.')}</h2>
      </div>
      <VideoCarousel reels={reels} />
    </section>
  );
}
