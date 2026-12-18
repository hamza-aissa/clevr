import ArticleArt from './article-art.jsx';
import ResponsiveImage from '../ui/responsive-image.jsx';
import { getArticleCover } from '../../content/article-covers.js';
import styles from '../../styles/article-cover.module.css';

// The same cover everywhere an article appears. A photo uploaded in the CMS is shown as it is.
export default function ArticleCover({ post, sizes, eager = false }) {
  const cover = getArticleCover(post);
  if (!cover) return <span className={styles.cover}>
    <ResponsiveImage className={styles.photo} src={post.image} alt={post.imageAlt ?? ''} width={1200} height={800} sizes={sizes} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  </span>;
  return <span className={styles.cover} data-tone={cover.tone} data-cover style={{ backgroundImage: `url(/content/covers/fonds/${cover.tone}.svg)` }}>
    {cover.logo
      // eslint-disable-next-line @next/next/no-img-element
      ? <img className={styles.logo} src={`/content/logos/${cover.logo}${cover.tone === 'vert' ? '-clair' : ''}.svg`} alt="" width="400" height="240" loading={eager ? 'eager' : 'lazy'} decoding="async" />
      : <ArticleArt name={cover.art} />}
  </span>;
}
