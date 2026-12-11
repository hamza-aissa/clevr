'use client';
import { withBasePath } from '../../lib/paths.js';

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
      <div aria-label="Mise en page des articles" className="blog-view-switcher flex justify-end pt-0 pb-[20px] [background:var(--surface)] text-black px-[7vw] gap-[5px] mobile:pb-[16px] mobile:px-[6vw]" role="group">
        {layouts.map(option => (
          <button
            aria-label={option.label}
            aria-pressed={layout === option.id}
            className="blog-view-option flex items-center justify-center min-h-[40px] rounded-[999px] [background:transparent] text-muted text-[11px] cursor-pointer py-[0] px-[12px] gap-[8px] [border:1px_solid_transparent] narrow:text-[10px] narrow:px-[8px] narrow:gap-[5px] [&_svg]:[flex:none] [&_svg]:w-[18px] [&_svg]:h-[18px] narrow:[&_svg]:w-[16px] narrow:[&_svg]:h-[16px] [&:hover]:text-black [&:hover]:[border-color:var(--line-dark)] [&[aria-pressed=true]]:[background:var(--black)] [&[aria-pressed=true]]:text-ink"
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
      <section aria-label="Articles" className={`blog-list blog-list--${layout} grid grid-cols-[repeat(2,minmax(0,1fr))] [background:var(--surface)] text-black py-[12vh] px-[7vw] gap-[5vw] mobile:grid-cols-[1fr] mobile:py-[9vh] mobile:px-[6vw] [.blog-results--list_&]:block [.blog-results--concise_&]:block`}>
        {posts.map((post, index) => (
          <article className={index === 0 ? "blog-card blog-card-featured grid [align-content:start] col-[1/-1] grid-cols-[minmax(0,1.15fr)_minmax(280px,.85fr)] items-center gap-[6vw] mobile:col-[auto] mobile:grid-cols-[1fr] mobile:gap-[24px] [&_h2]:text-[clamp(27px,3.3vw,48px)] [&_h2]:font-semibold [&_h2]:leading-[1] [&_h2]:tracking-[-.055em] narrow:[&_h2]:text-[32px] [.blog-results--list_&]:items-center [.blog-results--list_&]:col-[auto] [.blog-results--list_&]:[border-top:1px_solid_var(--line-dark)] [.blog-results--concise_&]:items-center [.blog-results--concise_&]:col-[auto] [.blog-results--concise_&]:[border-top:1px_solid_var(--line-dark)] [.blog-results--concise_&_h2]:text-[clamp(20px,2.4vw,32px)]" : "blog-card grid [align-content:start] [&_h2]:text-[clamp(27px,3.3vw,48px)] [&_h2]:font-semibold [&_h2]:leading-[1] [&_h2]:tracking-[-.055em] narrow:[&_h2]:text-[32px] [.blog-results--list_&]:items-center [.blog-results--list_&]:[border-top:1px_solid_var(--line-dark)] [.blog-results--concise_&]:items-center [.blog-results--concise_&]:[border-top:1px_solid_var(--line-dark)] [.blog-results--concise_&_h2]:text-[clamp(20px,2.4vw,32px)]"} key={post.slug}>
            <Link aria-label={`Lire : ${post.title}`} className="blog-card-image block aspect-[1.5] rounded-[14px] [background:#dfe3dd] overflow-hidden mobile:aspect-[1.3] [&_img]:w-full [&_img]:h-full [&_img]:object-cover [.blog-results--list_&]:aspect-[1.5] narrow:[.blog-results--list_&]:aspect-[1.6] [.blog-results--concise_&]:hidden" href={`/blog/${post.slug}`}>
              <img alt={post.imageAlt} loading="lazy" src={withBasePath(post.image)} />
            </Link>
            <div className="blog-card-content grid [justify-items:start] gap-[17px] [&>p]:max-w-[520px] [&>p]:text-muted [&>p]:text-[14px] [&>p]:leading-[1.7] [.blog-results--list_&>p]:max-w-none [.blog-results--concise_&]:contents [.blog-results--concise_&>p]:max-w-none [.blog-results--concise_&>p]:text-[12px] mobile:[.blog-results--concise_&>p]:col-[2] narrow:[.blog-results--concise_&>p]:col-[auto]">
              <span className="blog-category text-green text-[10px] font-bold tracking-[.12em] uppercase">{post.category}</span>
              <h2>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h2>
              <p>{post.excerpt}</p>
              <Link className="article-cta inline-flex items-center justify-between w-max min-w-[175px] pr-[8px] pl-[20px] rounded-[999px] text-[12px] font-semibold py-[8px] gap-[34px] [border:1px_solid_currentColor] [.blog-card_&]:mt-[5px] [.blog-card_&]:text-black [.blog-results--concise_.blog-card_&]:hidden" href={`/blog/${post.slug}`}>
                Lire l’article
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}
