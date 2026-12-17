'use client';

import Link from 'next/link';
import { useEffect, useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import BlogHero from './blog-hero.jsx';
import BlogAuthor from './blog-author.jsx';
import { formatBlogDate, getTopicId } from '../../lib/blog.js';
import styles from '../../styles/blog.module.css';
import ResponsiveImage from '../ui/responsive-image.jsx';

export default function BlogPostLayout({ posts }) {
  const [filter, setFilter] = useState({ category: 'all', tag: '' });
  const reduced = useReducedMotion();
  const id = useId();
  const categories = [...new Map(posts.map(post => [post.categoryId, {id:post.categoryId,label:post.category}])).values()];
  const topics = [...new Set(posts.flatMap(post => post.tags))];
  const tagLabel = topics.find(tag => getTopicId(tag) === filter.tag);
  const visible = posts.filter(post => filter.tag ? post.tags.some(tag => getTopicId(tag) === filter.tag) : filter.category === 'all' || post.categoryId === filter.category);

  useEffect(() => {
    const sync = () => {
      const params = new URLSearchParams(window.location.search);
      const category = params.get('categorie');
      const tag = params.get('theme');
      setFilter({ category: categories.some(item => item.id === category) ? category : 'all', tag: topics.some(item => getTopicId(item) === tag) ? tag : '' });
    };
    sync();
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, [posts]);

  function select(category) {
    setFilter({ category, tag: '' });
    const url = new URL(window.location.href);
    url.searchParams.delete('theme');
    if (category === 'all') url.searchParams.delete('categorie');
    else url.searchParams.set('categorie', category);
    window.history.replaceState(window.history.state, '', `${url.pathname}${url.search}${url.hash}`);
  }

  return <>
    <BlogHero>
      <div className={styles.filters} role="group" aria-label="Filtrer les articles par catégorie">
        {[{ id: 'all', label: 'Tous les articles' }, ...categories].map(category => {
          const selected = !filter.tag && filter.category === category.id;
          return <button key={category.id} type="button" aria-pressed={selected} onClick={() => select(category.id)}>
            {selected && <motion.span className={styles.filterSurface} layoutId={`${id}-filter`} transition={{ duration: reduced ? 0 : .3, ease: [.16, 1, .3, 1] }} />}
            <span>{category.label}</span>
          </button>;
        })}
      </div>
    </BlogHero>
    <section className={`${styles.wrap} ${styles.posts}`} aria-labelledby="blog-posts-title">
      <div className={styles.postsHeading}>
        <h2 id="blog-posts-title">{tagLabel ? `À propos de ${tagLabel.toLocaleLowerCase('fr')}.` : 'Les derniers articles.'}</h2>
        <span role="status" aria-live="polite">{visible.length} article{visible.length > 1 ? 's' : ''}</span>
      </div>
      {tagLabel && <button className={styles.resetFilter} onClick={() => select('all')} type="button">Voir tous les articles</button>}
      <div className={styles.postGrid}>
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((post, index) => <motion.article key={post.slug} className={styles.card} layout="position"
            initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : -8 }}
            transition={{ duration: reduced ? 0 : .35, delay: index * .04, ease: [.16, 1, .3, 1] }}>
            <Link className={styles.cardLink} href={`/blog/${post.slug}`} aria-labelledby={`${id}-${post.slug}`}>
              <span className={styles.cardImage} style={{ background: post.imageBackground }}>
                <ResponsiveImage src={post.image} alt={post.imageAlt} width={640} height={426} loading="lazy" decoding="async"
                  sizes="(max-width: 760px) 92vw, (max-width: 1200px) 45vw, 420px"
                  style={{ objectFit: post.imageFit, objectPosition: post.imagePosition, padding: post.imageFit === 'contain' ? '48px' : undefined }} />
              </span>
              <div className={styles.cardContent}>
                <span className={styles.cardMeta}><time dateTime={post.publishedAt}>{formatBlogDate(post.publishedAt)}</time><span aria-hidden="true">·</span><span>{post.readingMinutes} min de lecture</span></span>
                <span className={styles.cardCategory}>{post.category}</span>
                <h3 id={`${id}-${post.slug}`}>{post.title}</h3>
                <span className={styles.cardExcerpt}>{post.excerpt}</span>
                <BlogAuthor />
              </div>
            </Link>
          </motion.article>)}
        </AnimatePresence>
      </div>
    </section>
  </>;
}
