import { notFound } from 'next/navigation';
import SiteHeader from '../../../components/layout/site-header.jsx';
import SiteFooter from '../../../components/layout/site-footer.jsx';
import BlogPostLayout from '../../../components/blog/blog-post-layout.jsx';
import BlogContact from '../../../components/blog/blog-contact.jsx';
import { getPublishedBlogPosts } from '../../../lib/cms.js';
import { getBlogIndexMetadata } from '../../../lib/blog-seo.js';
import styles from '../../../styles/blog.module.css';

export const metadata = getBlogIndexMetadata();

export const dynamic = "force-dynamic";
export default async function BlogPage() {
  const blogPosts = await getPublishedBlogPosts();
  if (!blogPosts.length) notFound();
  return <>
    <SiteHeader />
    <main id="main-content" className={`page-frame ${styles.page}`} data-page="blog">
      <BlogPostLayout posts={blogPosts} />
      <BlogContact />
      <SiteFooter />
    </main>
  </>;
}
