import { withBasePath } from '../../../lib/paths.js';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import SiteHeader from '../../../components/layout/site-header.jsx';
import SiteFooter from '../../../components/layout/site-footer.jsx';
import ArticleHeader from '../../../components/blog/article-header.jsx';
import ArticleBody from '../../../components/blog/article-body.jsx';
import BlogComments from '../../../components/blog/blog-comments.jsx';
import { blogPosts, getBlogPost } from '../../../lib/blog.js';

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} | Actualités — Clevr`,
    description: post.excerpt
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return (
    <main className="page-frame inner-page blog-page z-[1] min-h-[100svh] [transform-origin:center_top] [background:var(--surface)] text-black [&.is-previous-page]:z-0 [&.is-next-page]:top-0 [&.is-next-page]:right-0 [&.is-next-page]:bottom-0 [&.is-next-page]:left-0 [&.is-next-page]:z-[40] [.page-frame&]:[background:var(--surface)] [.page-frame&]:text-foreground">
      <SiteHeader />
      <article className="blog-article pt-[18vh] pb-[12vh] [background:var(--surface)] text-black px-[7vw] mobile:pt-[16vh] mobile:pb-[9vh] mobile:px-[6vw]">
        <Link className="back-work w-max pb-[5px] text-[12px] [border-top-color:var(--line-dark-bg)] [border-right-color:var(--line-dark-bg)] [border-left-color:var(--line-dark-bg)] [border-bottom:1px_solid_var(--line-dark-bg)] [.blog-article>&]:inline-block [.blog-article>&]:mb-[50px]" href={withBasePath("/blog")}>← Tous les articles</Link>
        <ArticleHeader post={post} />
        <figure className="blog-article-cover [&_img]:w-full [&_img]:h-full [&_img]:object-cover h-[min(68vh,720px)] min-h-[280px] mb-[75px] rounded-[16px] [background:#dfe3dd] overflow-hidden mobile:mb-[45px]"><img alt={post.imageAlt} src={withBasePath(post.image)} /></figure>
        <ArticleBody sections={post.sections} />
        <BlogComments postSlug={post.slug} />
        <Link className="blog-back-link inline-block py-[15px] px-[0]" href="/blog">← Revenir aux actualités</Link>
      </article>
      <SiteFooter variant="news" />
    </main>
  );
}
