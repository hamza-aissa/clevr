import Link from 'next/link';
import BlogComments from './blog-comments.jsx';
import SiteFooter from './site-footer.jsx';
import SiteHeader from './site-header.jsx';

export default function BlogArticle({ post }) {
  return (
    <main className="page-frame inner-page blog-page">
      <SiteHeader />
      <article className="blog-article">
        <Link className="back-work" href="/blog">← Tous les articles</Link>
        <header className="blog-article-header">
          <span className="blog-category">{post.category}</span>
          <h1>{post.title}</h1>
          <p>{post.excerpt}</p>
        </header>
        <figure className="blog-article-cover">
          <img alt={post.imageAlt} src={post.image} />
        </figure>
        <div className="blog-article-body">
          {post.sections.map(section => (
            <section key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
            </section>
          ))}
        </div>
        <BlogComments postSlug={post.slug} />
        <Link className="blog-back-link" href="/blog">← Revenir aux actualités</Link>
      </article>
      <SiteFooter variant="news" />
    </main>
  );
}
