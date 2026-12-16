import SiteHeader from '../../components/layout/site-header.jsx';
import SiteFooter from '../../components/layout/site-footer.jsx';
import BlogPostLayout from '../../components/blog/blog-post-layout.jsx';
import BlogContact from '../../components/blog/blog-contact.jsx';
import { blogPosts } from '../../lib/blog.js';
import { getBlogIndexMetadata } from '../../lib/blog-seo.js';
import styles from '../../styles/blog.module.css';

export const metadata = getBlogIndexMetadata();

export default function BlogPage() {
  return <>
    <SiteHeader />
    <main id="main-content" className={`page-frame ${styles.page}`} data-page="blog">
      <BlogPostLayout posts={blogPosts} />
      <BlogContact />
      <SiteFooter />
    </main>
  </>;
}
