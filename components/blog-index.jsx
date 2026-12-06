import Link from 'next/link';
import SiteFooter from './site-footer.jsx';
import SiteHeader from './site-header.jsx';
import BlogPostLayout from './blog-post-layout.jsx';
import { blogPosts } from '../lib/blog-posts.js';

export default function BlogIndex() {
  return (
    <main className="page-frame inner-page blog-page">
      <SiteHeader />
      <header className="blog-hero">
        <span className="section-eyebrow">Actualités de Clevr</span>
        <h1>
          Idées, terrain
          <br />
          <em>et mouvement.</em>
        </h1>
        <p>Des réflexions sur la stratégie, les contenus et les projets que nous construisons.</p>
      </header>
      <BlogPostLayout posts={blogPosts} />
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
