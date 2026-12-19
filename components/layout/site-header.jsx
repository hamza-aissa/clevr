import { hasPublishedArticles } from '../../lib/blog-visibility.js';
import SiteNav from './site-nav.jsx';

export default async function SiteHeader() {
  return <SiteNav showBlog={await hasPublishedArticles()} />;
}
