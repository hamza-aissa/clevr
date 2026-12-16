import { getBlogStructuredData, serializeStructuredData } from '../../lib/blog-seo.js';

export default function ArticleStructuredData({ post }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(getBlogStructuredData(post)) }} />;
}
