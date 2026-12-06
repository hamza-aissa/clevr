import { notFound } from 'next/navigation';
import BlogArticle from '../../../components/blog-article.jsx';
import { blogPosts, getBlogPost } from '../../../lib/blog-posts.js';

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};

  return {
    title: `${post.title} | Le journal de Clevr`,
    description: post.excerpt
  };
}

export default async function BlogArticlePage({ params }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  return <BlogArticle post={post} />;
}
