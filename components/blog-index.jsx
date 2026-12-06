import Link from 'next/link';
import SiteFooter from './site-footer.jsx';
import SiteHeader from './site-header.jsx';
import { blogPosts } from '../lib/blog-posts.js';

export default function BlogIndex() {
  return (
    <main className="page-frame inner-page blog-page">
      <SiteHeader />
      <header className="blog-hero">
        <span className="section-eyebrow">Le journal de Clevr</span>
        <h1>
          Idées, terrain
          <br />
          <em>et mouvement.</em>
        </h1>
        <p>Des réflexions sur la stratégie, les contenus et les projets que nous construisons.</p>
      </header>
      <section aria-label="Articles" className="blog-list">
        {blogPosts.map((post, index) => (
          <article className={`blog-card${index === 0 ? ' blog-card-featured' : ''}`} key={post.slug}>
            <Link aria-label={`Lire : ${post.title}`} className="blog-card-image" href={`/blog/${post.slug}`}>
              <img alt={post.imageAlt} loading="lazy" src={post.image} />
            </Link>
            <div className="blog-card-content">
              <span className="blog-category">{post.category}</span>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.excerpt}</p>
              <Link className="article-cta" href={`/blog/${post.slug}`}>
                Lire l’article
              </Link>
            </div>
          </article>
        ))}
      </section>
      <section className="page-cta">
        <p>Une réflexion à partager ?</p>
        <Link className="mega-cta" href="/contact.html">
          <span>Ouvrons la conversation</span>
          <i>Nous écrire</i>
        </Link>
      </section>
      <SiteFooter variant="news" />
    </main>
  );
}
