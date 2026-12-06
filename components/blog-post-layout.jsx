'use client';

import Link from 'next/link';
import { useState } from 'react';

const layouts = [
  {
    id: 'grid',
    label: 'Grille',
    icon: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    )
  },
  {
    id: 'list',
    label: 'Liste',
    icon: (
      <>
        <rect x="3" y="4" width="6" height="16" rx="1" />
        <path d="M13 7h8M13 12h8M13 17h8" />
      </>
    )
  },
  {
    id: 'concise',
    label: 'Compacte',
    icon: (
      <>
        <path d="M9 6h12M9 12h12M9 18h12" />
        <circle cx="4.5" cy="6" r=".75" />
        <circle cx="4.5" cy="12" r=".75" />
        <circle cx="4.5" cy="18" r=".75" />
      </>
    )
  }
];

export default function BlogPostLayout({ posts }) {
  const [layout, setLayout] = useState('grid');

  return (
    <div className={`blog-results blog-results--${layout}`}>
      <div aria-label="Mise en page des articles" className="blog-view-switcher" role="group">
        {layouts.map(option => (
          <button
            aria-label={option.label}
            aria-pressed={layout === option.id}
            className="blog-view-option"
            key={option.id}
            onClick={() => setLayout(option.id)}
            title={option.label}
            type="button"
          >
            <svg
              aria-hidden="true"
              fill="none"
              focusable="false"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
              viewBox="0 0 24 24"
            >
              {option.icon}
            </svg>
            <span>{option.label}</span>
          </button>
        ))}
      </div>
      <section aria-label="Articles" className={`blog-list blog-list--${layout}`}>
        {posts.map((post, index) => (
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
    </div>
  );
}
