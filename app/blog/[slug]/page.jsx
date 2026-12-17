import { notFound } from 'next/navigation';
import Link from 'next/link';
import SiteHeader from '../../../components/layout/site-header.jsx';
import SiteFooter from '../../../components/layout/site-footer.jsx';
import ArticleHeader from '../../../components/blog/article-header.jsx';
import ArticleBody from '../../../components/blog/article-body.jsx';
import ArticleSidebar from '../../../components/blog/article-sidebar.jsx';
import BlogComments from '../../../components/blog/blog-comments.jsx';
import ArticleStructuredData from '../../../components/blog/article-structured-data.jsx';
import ResponsiveImage from '../../../components/ui/responsive-image.jsx';
import { getBlogArticleMetadata } from '../../../lib/blog-seo.js';
import { getService, getServiceHref } from '../../../content/services.js';
import { getRelatedBlogPosts } from '../../../lib/blog.js';
import { getPublishedBlogPosts, getPublishedBlogPost, getPublishedProject } from '../../../lib/cms.js';
import styles from '../../../styles/blog.module.css';

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPublishedBlogPost(slug);
  if (!post) return {};
  return getBlogArticleMetadata(post);
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const posts = await getPublishedBlogPosts();
  const post = posts.find(p => p.slug === slug);
  if (!post) notFound();
  const linkedProject = post.projectSlug ? await getPublishedProject(post.projectSlug) : null;

  return <>
    <SiteHeader />
    <main id="main-content" className={`page-frame ${styles.page}`} data-page="article" key={post.slug}>
      <ArticleStructuredData post={post} />
      <div className={styles.articleLayout}>
        <article className={styles.article}>
          <ArticleHeader post={post} />
          <figure className={styles.coverFigure}>
            <div className={styles.articleCover} style={{ background: post.imageBackground }}>
              <ResponsiveImage src={post.image} alt={post.imageAlt} width={1200} height={675} fetchPriority="high" loading="eager" decoding="async"
                sizes="(max-width: 960px) 92vw, 900px"
                style={{ objectFit: post.imageFit, objectPosition: post.imagePosition, padding: post.imageFit === 'contain' ? '64px' : undefined }} />
            </div>
            {post.imageCredit && <figcaption className={styles.imageCredit}>Photo : <a href={post.imageCredit.url} target="_blank" rel="noopener noreferrer">{post.imageCredit.name}</a><span aria-hidden="true"> · </span><a href={post.imageCredit.licenseUrl} target="_blank" rel="noopener noreferrer">Licence d’utilisation</a></figcaption>}
          </figure>
          <ArticleBody sections={post.sections} />
          {post.serviceIds?.length > 0 && <section className={styles.articleServices} aria-labelledby="article-services-title">
            <h2 id="article-services-title">Passer de la réflexion à l’action.</h2>
            <p>Retrouvez les accompagnements liés à ce sujet.</p>
            <div>{post.serviceIds.map(id => { const service = getService(id); if (!service) return null; return <Link href={getServiceHref(service)} key={id}>{service.title}<span aria-hidden="true">→</span></Link>; })}</div>
          </section>}
          {post.sources?.length > 0 && <section className={styles.articleSources} aria-labelledby="article-sources-title">
            <h2 id="article-sources-title">Références utiles</h2>
            <ul>{post.sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}<span className="sr-only"> (nouvel onglet)</span></a></li>)}</ul>
          </section>}
          {linkedProject && <div className={styles.projectNote}><p>Les choix éditoriaux prennent forme dans le projet.</p><Link className="home-text-link" href={`/work/${post.projectSlug}`}>Explorer le cas complet</Link></div>}
          <BlogComments postSlug={post.slug} />
          <Link className={styles.backLink} href="/blog">Revenir aux actualités</Link>
        </article>
        <ArticleSidebar post={post} related={getRelatedBlogPosts(post, posts)} />
      </div>
      <SiteFooter />
    </main>
  </>;
}
