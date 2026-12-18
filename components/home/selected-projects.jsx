import VideoCarousel from './video-carousel.jsx';

export default function SelectedProjects({ reels }) {
  return (
    <section className="home-reels-section" aria-labelledby="selected-title" id="work">
      <div className="home-reels-heading home-wrap">
        <a className="home-reels-all" href="/work">Toutes nos réalisations <span aria-hidden="true">→</span></a>
        <h2 id="selected-title">Nos dernières réalisations.</h2>
      </div>
      <VideoCarousel reels={reels} />
    </section>
  );
}
