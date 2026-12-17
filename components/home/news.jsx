import Link from 'next/link';
import ResponsiveImage from '../ui/responsive-image.jsx';

export default function HomeNews({ articles }) {
  if (!articles.length) return null;
  return <section className="home-news home-wrap home-section" aria-labelledby="home-news-title">
    <div className="home-section-heading">
      <h2 id="home-news-title">À lire chez Clevr.</h2>
      <div><p>Des idées, des retours de terrain et des pistes pour faire avancer votre communication.</p><Link className="home-text-link" href="/blog">Tous nos articles</Link></div>
    </div>
    <div className="home-project-grid">
      {articles.map(post => <Link className="home-project home-news-card" href={`/blog/${post.slug}`} key={post.slug}>
        <figure className="home-project-image" style={{ background: post.imageBackground }}><ResponsiveImage src={post.image} alt={post.imageAlt} loading="lazy" decoding="async"
          sizes="(max-width: 760px) 92vw, (max-width: 1200px) 30vw, 420px" style={{ objectFit: post.imageFit, objectPosition: post.imagePosition }} /></figure>
        <p className="home-project-status">{post.category}</p>
        <div className="home-project-title"><h3>{post.title}</h3></div>
        <p className="home-project-need">{post.excerpt}</p>
      </Link>)}
    </div>
    <Link className="home-text-link" href="#newsletter">Recevoir nos prochains articles par email</Link>
  </section>;
}
