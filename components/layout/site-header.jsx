import { showsArticles } from '../../lib/i18n.js';
import SiteNav from './site-nav.jsx';

export default async function SiteHeader() {
  return <SiteNav showBlog={await showsArticles()} />;
}
