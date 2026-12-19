import { serializeStructuredData } from '../../lib/blog-seo.js';

export default function StructuredData({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeStructuredData(data) }} />;
}
