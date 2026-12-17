import Link from 'next/link';
import { CalendarBlankIcon } from '@phosphor-icons/react/dist/ssr/CalendarBlank';
import { ArticleShare } from './article-actions.jsx';
import { formatBlogDate, getTopicId } from '../../lib/blog.js';
import styles from '../../styles/blog.module.css';
import { getService, getServiceHref } from '../../content/services.js';
import ResponsiveImage from '../ui/responsive-image.jsx';

export default function ArticleSidebar({ post, related }) {
  const service = post.serviceIds?.[0] ? getService(post.serviceIds[0]) : null;
  return <aside className={styles.sidebar} aria-label="Autour de cet article">
    <div className={styles.sidebarSurface}>
      <section className={styles.sidebarBlock} aria-labelledby="article-share-title">
        <h2 id="article-share-title">Partager l’article</h2>
        <ArticleShare slug={post.slug} title={post.title} />
      </section>
      <section className={styles.sidebarBlock} aria-labelledby="article-tags-title">
        <h2 id="article-tags-title">Les sujets abordés</h2>
        <div className={styles.tagList}>{post.tags.map(tag => <Link href={`/blog?theme=${getTopicId(tag)}`} key={tag}>{tag}</Link>)}</div>
      </section>
      <section className={styles.sidebarBlock} aria-labelledby="article-related-title">
        <h2 id="article-related-title">À lire aussi</h2>
        <div className={styles.relatedPosts}>{related.map(item => <Link href={`/blog/${item.slug}`} key={item.slug} className={styles.relatedPost}>
          <span className={styles.relatedImage} style={{ background: item.imageBackground }}><ResponsiveImage src={item.image} alt="" width={100} height={80} sizes="100px" loading="lazy" style={{ objectFit: item.imageFit, objectPosition: item.imagePosition, padding: item.imageFit === 'contain' ? '12px' : undefined }} /></span>
          <span><span className={styles.relatedDate}><CalendarBlankIcon size={15} aria-hidden="true" /><time dateTime={item.publishedAt}>{formatBlogDate(item.publishedAt)}</time></span><span className={styles.relatedTitle}>{item.title}</span></span>
        </Link>)}</div>
      </section>
      <section className={styles.sidebarContact} aria-labelledby="article-contact-title">
        <h2 id="article-contact-title">De l’idée à l’action.</h2>
        <p>{service ? service.benefit : 'Une idée à préciser, un message à faire passer. Trouvons le bon point de départ.'}</p>
        <Link href={service ? getServiceHref(service) : '/contact'} className="home-button">{service ? 'Explorer cet accompagnement' : 'Parlons de votre projet'}</Link>
        {service && <Link href="/contact" className={styles.sidebarContactLink}>Présenter mon projet</Link>}
      </section>
    </div>
  </aside>;
}
