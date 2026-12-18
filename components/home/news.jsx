import Link from 'next/link';
import ResponsiveImage from '../ui/responsive-image.jsx';
import { clientReferences } from '../../content/home.js';

// Logo files are named after the project, except Remember Me, whose brand is Dexon.
function clientLogo(slug) {
  const name = slug === 'remember-me' ? 'dexon' : slug;
  return clientReferences.includes(name) ? name : null;
}

export default function HomeNews({ articles }) {
  if (!articles.length) return null;
  return <section className="home-news home-wrap home-section" aria-labelledby="home-news-title">
    <div className="home-section-heading">
      <h2 id="home-news-title">Actualités.</h2>
      <div><p>Conseils vidéo et coulisses de nos projets.</p><Link className="home-text-link" href="/blog">Tous les articles</Link></div>
    </div>
    <div className="home-project-grid">
      {articles.map((post, index) => {
        // Articles about a client carry its logo: green covers on the sides, white in the middle.
        const logo = clientLogo(post.projectSlug);
        const tone = index % 2 ? 'clair' : 'vert';
        return <Link className="home-project home-news-card" href={`/blog/${post.slug}`} key={post.slug}>
        {logo ? <figure className="home-project-image home-news-cover" data-tone={tone} style={{ backgroundImage: `url(/content/covers/fonds/${tone}.svg)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/content/logos/${logo}${tone === 'vert' ? '-clair' : ''}.svg`} alt="" width="400" height="240" loading="lazy" decoding="async" />
        </figure> : <figure className="home-project-image" style={{ background: post.imageBackground }}><ResponsiveImage src={post.image} alt={post.imageAlt} loading="lazy" decoding="async"
          sizes="(max-width: 760px) 92vw, (max-width: 1200px) 30vw, 420px" style={{ objectFit: post.imageFit, objectPosition: post.imagePosition }} /></figure>}
        <p className="home-project-status">{post.category}</p>
        <div className="home-project-title"><h3>{post.title}</h3></div>
        <p className="home-project-need">{post.excerpt}</p>
      </Link>; })}
    </div>
    <Link className="home-text-link" href="#newsletter">Recevoir les prochains par email</Link>
  </section>;
}
