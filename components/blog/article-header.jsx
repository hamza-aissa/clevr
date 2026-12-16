import Link from 'next/link';
import { ClockIcon } from '@phosphor-icons/react/dist/ssr/Clock';
import { CalendarBlankIcon } from '@phosphor-icons/react/dist/ssr/CalendarBlank';
import BlogAuthor from './blog-author.jsx';
import BlogReveal from './blog-reveal.jsx';
import { ArticleBookmark } from './article-actions.jsx';
import { formatBlogDate } from '../../lib/blog.js';
import styles from '../../styles/blog.module.css';

export default function ArticleHeader({ post }) {
  return <header className={styles.articleHeader}>
    <nav className={styles.breadcrumb} aria-label="Fil d’Ariane"><ol>
      <li><Link href="/">Accueil</Link></li>
      <li><Link href="/blog">Actualités</Link></li>
      <li><Link href={`/blog?categorie=${post.categoryId}`}>{post.category}</Link></li>
    </ol></nav>
    <BlogReveal><h1>{post.title}</h1></BlogReveal>
    <div className={styles.articleMeta}>
      <span className={styles.metaPill}><BlogAuthor compact /></span>
      <Link className={styles.metaPill} href={`/blog?categorie=${post.categoryId}`}>{post.category}</Link>
      <span className={styles.metaPill}><ClockIcon size={17} aria-hidden="true" />{post.readingMinutes} min de lecture</span>
      <span className={styles.metaPill}><CalendarBlankIcon size={17} aria-hidden="true" /><time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time></span>
      <ArticleBookmark slug={post.slug} />
    </div>
  </header>;
}
